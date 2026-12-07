#!/usr/bin/env python3
"""
SansBook Local Server (Zero Dependencies)
- Serves static frontend files with no-store cache headers
- Saves uploaded author books/PDFs/PPTXs/EPUBs into real folders under ./repository/
Run: python server.py
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, quote, unquote, urlparse
import json
import os
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
REPO_ROOT = ROOT / "repository"

# Ensure base repository folders exist
for sub in [
    "authors",
    "public-domain/poetry",
    "public-domain/mystery",
    "public-domain/science-fiction",
    "public-domain/philosophy",
    "public-domain/fantasy",
]:
    (REPO_ROOT / sub).mkdir(parents=True, exist_ok=True)


def safe_rel_path(raw: str) -> Path:
    parts = [re.sub(r"[^a-zA-Z0-9._-]", "-", p) for p in raw.replace("\\", "/").split("/") if p and p not in (".", "..")]
    if parts and parts[0] == "repository":
        parts = parts[1:]
    target = (REPO_ROOT / Path(*parts)).resolve() if parts else REPO_ROOT.resolve()
    if not str(target).startswith(str(REPO_ROOT.resolve())):
        raise ValueError("Invalid path")
    return target


class SansBookHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, code: int, payload: dict):
        data = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            return self.send_json(200, {"ok": True, "repository": str(REPO_ROOT)})

        if parsed.path == "/api/repository":
            files = []
            for p in REPO_ROOT.rglob("*"):
                if p.is_file():
                    rel = p.relative_to(ROOT).as_posix()
                    files.append({"path": rel, "size": p.stat().st_size})
            return self.send_json(200, {"files": files})

        if parsed.path == "/api/arxiv":
            return self.handle_arxiv(parse_qs(parsed.query))

        if parsed.path == "/api/wos":
            return self.handle_wos(parse_qs(parsed.query))

        return super().do_GET()

    def handle_arxiv(self, qs: dict):
        query = (qs.get("q", [""])[0] or "").strip()
        try:
            max_results = min(15, max(1, int(qs.get("max", ["8"])[0])))
        except ValueError:
            max_results = 8

        search_expr = (
            f"all:{quote(query)}"
            if query
            else "cat:cs.AI+OR+cat:cs.LG+OR+cat:cs.CL+OR+cat:quant-ph"
        )
        url = (
            "https://export.arxiv.org/api/query"
            f"?search_query={search_expr}&sortBy=submittedDate&sortOrder=descending&max_results={max_results}"
        )
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "SansBookArchive/1.0"})
            with urllib.request.urlopen(req, timeout=8) as resp:
                xml_bytes = resp.read()
            ns = {
                "atom": "http://www.w3.org/2005/Atom",
                "arxiv": "http://arxiv.org/schemas/atom",
            }
            root = ET.fromstring(xml_bytes)
            items = []
            for entry in root.findall("atom:entry", ns):
                raw_id = (entry.findtext("atom:id", "", ns) or "").strip()
                arxiv_id = raw_id.rsplit("/abs/", 1)[-1]
                title = " ".join((entry.findtext("atom:title", "", ns) or "").split())
                summary = " ".join((entry.findtext("atom:summary", "", ns) or "").split())
                published = (entry.findtext("atom:published", "", ns) or "")[:10]
                authors = [
                    " ".join((a.findtext("atom:name", "", ns) or "").split())
                    for a in entry.findall("atom:author", ns)
                ]
                primary_el = entry.find("arxiv:primary_category", ns)
                primary_cat = primary_el.attrib.get("term", "cs.AI") if primary_el is not None else "cs.AI"
                pdf_url = raw_id.replace("/abs/", "/pdf/") if "/abs/" in raw_id else raw_id
                items.append({
                    "id": f"arxiv:{arxiv_id}",
                    "title": title,
                    "authors": authors[:5],
                    "summary": summary,
                    "published": published,
                    "category": primary_cat,
                    "url": raw_id,
                    "pdf_url": pdf_url,
                })
            return self.send_json(200, {"ok": True, "source": "arXiv Official API", "items": items})
        except Exception as exc:
            return self.send_json(200, {"ok": False, "source": "arXiv Official API", "error": str(exc), "items": []})

    def handle_wos(self, qs: dict):
        api_key = (self.headers.get("X-Wos-Api-Key") or os.environ.get("WOS_API_KEY") or "").strip()
        if not api_key:
            return self.send_json(200, {
                "ok": False,
                "requiresKey": True,
                "source": "Web of Science Starter API",
                "message": "Clarivate Web of Science API key not set.",
                "items": [],
            })
        query = (qs.get("q", ["artificial intelligence"])[0] or "artificial intelligence").strip()
        try:
            max_results = min(12, max(1, int(qs.get("max", ["6"])[0])))
        except ValueError:
            max_results = 6
        url = f"https://api.clarivate.com/apis/wos-starter/v1/documents?db=WOS&q=TS=({quote(query)})&limit={max_results}"
        try:
            req = urllib.request.Request(url, headers={"X-ApiKey": api_key, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=8) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            hits = data.get("hits") or []
            items = []
            for h in hits:
                uid = h.get("uid") or ""
                names = [n.get("displayName", "") for n in (h.get("names", {}).get("authors") or []) if n.get("displayName")]
                links = h.get("links") or {}
                src = h.get("source") or {}
                doi = (h.get("identifiers") or {}).get("doi") or ""
                items.append({
                    "id": f"wos:{uid or len(items)}",
                    "title": h.get("title") or "Untitled WoS Record",
                    "authors": names[:5],
                    "venue": src.get("sourceTitle") or "Web of Science Core Collection",
                    "published": str(src.get("publishYear") or ""),
                    "doi": doi,
                    "url": links.get("record") or (f"https://doi.org/{doi}" if doi else "https://www.webofscience.com/"),
                })
            return self.send_json(200, {"ok": True, "source": "Web of Science API", "items": items})
        except Exception as exc:
            return self.send_json(200, {"ok": False, "source": "Web of Science API", "error": str(exc), "items": []})

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/upload":
            return self.send_json(404, {"error": "Not found"})

        try:
            length = int(self.headers.get("Content-Length", "0"))
            body = self.rfile.read(length)
            folder_raw = unquote(self.headers.get("X-Folder-Path", "repository/authors/author/general"))
            name_raw = unquote(self.headers.get("X-File-Name", "upload.bin"))
            book_id = re.sub(r"[^a-zA-Z0-9_-]", "", self.headers.get("X-Book-Id", ""))[:12]

            folder = safe_rel_path(folder_raw)
            folder.mkdir(parents=True, exist_ok=True)
            safe_name = re.sub(r"[^a-zA-Z0-9._-]", "-", os.path.basename(name_raw))
            final_name = f"{book_id}-{safe_name}" if book_id else safe_name
            dest = folder / final_name
            dest.write_bytes(body)

            rel_url = "/" + dest.relative_to(ROOT).as_posix()
            return self.send_json(200, {"ok": True, "url": rel_url, "path": dest.relative_to(ROOT).as_posix()})
        except Exception as exc:
            return self.send_json(400, {"error": str(exc)})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/delete":
            return self.send_json(404, {"error": "Not found"})
        try:
            qs = parse_qs(parsed.query)
            raw_path = qs.get("path", [""])[0]
            target = safe_rel_path(raw_path.lstrip("/"))
            if target.is_file():
                target.unlink()
            return self.send_json(200, {"ok": True})
        except Exception as exc:
            return self.send_json(400, {"error": str(exc)})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8123"))
    print(f"SansBook server running at http://127.0.0.1:{port}")
    print(f"Repository directory: {REPO_ROOT}")
    ThreadingHTTPServer(("127.0.0.1", port), SansBookHandler).serve_forever()
