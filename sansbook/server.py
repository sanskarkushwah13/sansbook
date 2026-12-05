#!/usr/bin/env python3
"""
SansBook Local Server (Zero Dependencies)
- Serves static frontend files with no-store cache headers
- Saves uploaded author books/PDFs/PPTXs/EPUBs into real folders under ./repository/
Run: python server.py
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
import json
import os
import re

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

        return super().do_GET()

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
