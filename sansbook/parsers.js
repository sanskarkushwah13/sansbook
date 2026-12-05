// SansBook Universal Document Parser & Smart Auto-Classifier
// Supports: TXT, MD, CSV, JSON, HTML, PDF, EPUB, PPTX, DOCX (zero external dependencies)

(function (global) {
  const TEXT_DECODER = new TextDecoder("utf-8");

  function findEocdOffset(bytes) {
    const minOffset = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minOffset; i--) {
      if (
        bytes[i] === 0x50 &&
        bytes[i + 1] === 0x4b &&
        bytes[i + 2] === 0x05 &&
        bytes[i + 3] === 0x06
      ) {
        return i;
      }
    }
    return -1;
  }

  async function inflateRaw(compressedBytes) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("DecompressionStream is not supported in this browser.");
    }
    const ds = new DecompressionStream("deflate-raw");
    const writer = ds.writable.getWriter();
    writer.write(compressedBytes);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function readZipEntries(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    const eocdOffset = findEocdOffset(bytes);
    if (eocdOffset === -1) {
      throw new Error("Invalid or unsupported ZIP archive.");
    }

    const totalEntries = view.getUint16(eocdOffset + 10, true);
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    const entries = new Map();

    let ptr = cdOffset;
    for (let i = 0; i < totalEntries; i++) {
      if (ptr + 46 > bytes.length || view.getUint32(ptr, true) !== 0x02014b50) break;

      const method = view.getUint16(ptr + 10, true);
      const compressedSize = view.getUint32(ptr + 20, true);
      const nameLen = view.getUint16(ptr + 28, true);
      const extraLen = view.getUint16(ptr + 30, true);
      const commentLen = view.getUint16(ptr + 32, true);
      const localHeaderOffset = view.getUint32(ptr + 42, true);

      const nameBytes = bytes.subarray(ptr + 46, ptr + 46 + nameLen);
      const name = TEXT_DECODER.decode(nameBytes);
      ptr += 46 + nameLen + extraLen + commentLen;

      if (name.endsWith("/")) continue;
      if (localHeaderOffset + 30 > bytes.length || view.getUint32(localHeaderOffset, true) !== 0x04034b50) {
        continue;
      }

      const lfhNameLen = view.getUint16(localHeaderOffset + 26, true);
      const lfhExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + lfhNameLen + lfhExtraLen;
      const rawData = bytes.subarray(dataStart, dataStart + compressedSize);

      let content;
      if (method === 0) {
        content = rawData.slice();
      } else if (method === 8) {
        content = await inflateRaw(rawData);
      } else {
        continue;
      }

      entries.set(name, content);
    }
    return entries;
  }

  function decodeXmlText(bytes) {
    return TEXT_DECODER.decode(bytes);
  }

  function stripHtmlToText(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script, style").forEach((el) => el.remove());
    const blocks = doc.querySelectorAll("h1, h2, h3, h4, p, li, div, blockquote, tr");
    if (blocks.length) {
      const lines = [];
      blocks.forEach((el) => {
        if (el.querySelector("p, h1, h2, h3, h4, li")) return;
        const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (txt) lines.push(txt);
      });
      if (lines.length) return lines.join("\n\n");
    }
    return (doc.body?.textContent || "").replace(/\s+\n/g, "\n").trim();
  }

  function resolveRelativePath(baseDir, relPath) {
    const cleanRel = relPath.split("#")[0];
    const parts = (baseDir ? baseDir.split("/") : []).concat(cleanRel.split("/"));
    const stack = [];
    parts.forEach((part) => {
      if (!part || part === ".") return;
      if (part === "..") stack.pop();
      else stack.push(part);
    });
    return stack.join("/");
  }

  async function parseEpub(arrayBuffer, fallbackTitle) {
    const entries = await readZipEntries(arrayBuffer);
    let opfPath = "";

    const containerBytes = entries.get("META-INF/container.xml");
    if (containerBytes) {
      const xml = new DOMParser().parseFromString(decodeXmlText(containerBytes), "application/xml");
      const rootfile = xml.querySelector("rootfile");
      opfPath = rootfile?.getAttribute("full-path") || "";
    }

    if (!opfPath) {
      for (const key of entries.keys()) {
        if (key.endsWith(".opf")) {
          opfPath = key;
          break;
        }
      }
    }

    const chapters = [];
    let metaTitle = fallbackTitle;
    let metaAuthor = "";

    if (opfPath && entries.has(opfPath)) {
      const opfDir = opfPath.includes("/") ? opfPath.slice(0, opfPath.lastIndexOf("/")) : "";
      const opfXml = new DOMParser().parseFromString(decodeXmlText(entries.get(opfPath)), "application/xml");

      const titleNode = opfXml.getElementsByTagNameNS("*", "title")[0];
      const creatorNode = opfXml.getElementsByTagNameNS("*", "creator")[0];
      if (titleNode?.textContent?.trim()) metaTitle = titleNode.textContent.trim();
      if (creatorNode?.textContent?.trim()) metaAuthor = creatorNode.textContent.trim();

      const manifest = new Map();
      opfXml.querySelectorAll("manifest > item").forEach((item) => {
        const id = item.getAttribute("id");
        const href = item.getAttribute("href");
        const mediaType = item.getAttribute("media-type") || "";
        if (id && href) manifest.set(id, { href: decodeURIComponent(href), mediaType });
      });

      const spineRefs = [...opfXml.querySelectorAll("spine > itemref")].map((ref) => ref.getAttribute("idref"));
      spineRefs.forEach((idref, index) => {
        const item = manifest.get(idref);
        if (!item) return;
        const fullPath = resolveRelativePath(opfDir, item.href);
        const fileBytes = entries.get(fullPath);
        if (!fileBytes) return;
        const htmlStr = decodeXmlText(fileBytes);
        const text = stripHtmlToText(htmlStr);
        if (!text) return;
        const doc = new DOMParser().parseFromString(htmlStr, "text/html");
        const heading = doc.querySelector("h1, h2, title")?.textContent?.trim();
        chapters.push({
          title: heading && heading.length < 80 ? heading : `Chapter ${chapters.length + 1}`,
          text
        });
      });
    }

    if (!chapters.length) {
      let idx = 1;
      for (const [name, content] of entries.entries()) {
        if (/\.(xhtml|html|htm)$/i.test(name)) {
          const text = stripHtmlToText(decodeXmlText(content));
          if (text) {
            chapters.push({ title: `Section ${idx++}`, text });
          }
        }
      }
    }

    return {
      title: metaTitle,
      author: metaAuthor,
      chapters: chapters.length ? chapters : [{ title: "EPUB Content", text: "No readable text chapters were found in this EPUB." }]
    };
  }

  function guessMimeFromExt(name) {
    const ext = (name.split(".").pop() || "").toLowerCase();
    const map = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      gif: "image/gif",
      svg: "image/svg+xml",
      webp: "image/webp"
    };
    return map[ext] || "application/octet-stream";
  }

  function uint8ToDataUrl(bytes, mime) {
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return `data:${mime};base64,${btoa(binary)}`;
  }

  async function parsePptx(arrayBuffer) {
    const entries = await readZipEntries(arrayBuffer);
    const slideNames = [...entries.keys()]
      .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
      .sort((a, b) => {
        const na = Number(a.match(/slide(\d+)\.xml/i)?.[1] || 0);
        const nb = Number(b.match(/slide(\d+)\.xml/i)?.[1] || 0);
        return na - nb;
      });

    const slides = [];
    for (let i = 0; i < slideNames.length; i++) {
      const slidePath = slideNames[i];
      const slideNum = slidePath.match(/slide(\d+)\.xml/i)?.[1] || String(i + 1);
      const xml = new DOMParser().parseFromString(decodeXmlText(entries.get(slidePath)), "application/xml");

      const paragraphs = [];
      const pNodes = xml.getElementsByTagNameNS("*", "p");
      for (const p of pNodes) {
        const tNodes = p.getElementsByTagNameNS("*", "t");
        const line = [...tNodes].map((t) => t.textContent || "").join("").trim();
        if (line) paragraphs.push(line);
      }

      // Speaker notes
      let notes = "";
      const relPath = `ppt/slides/_rels/slide${slideNum}.xml.rels`;
      const mediaUrls = [];
      if (entries.has(relPath)) {
        const relXml = new DOMParser().parseFromString(decodeXmlText(entries.get(relPath)), "application/xml");
        for (const rel of relXml.querySelectorAll("Relationship")) {
          const target = rel.getAttribute("Target") || "";
          const type = rel.getAttribute("Type") || "";
          const resolved = resolveRelativePath("ppt/slides", target);
          if (type.includes("notesSlide") && entries.has(resolved)) {
            const notesXml = new DOMParser().parseFromString(decodeXmlText(entries.get(resolved)), "application/xml");
            const noteText = [...notesXml.getElementsByTagNameNS("*", "t")]
              .map((t) => t.textContent || "")
              .join(" ")
              .replace(/\s+/g, " ")
              .trim();
            if (noteText) notes = noteText;
          } else if (type.includes("image") && entries.has(resolved) && mediaUrls.length < 3) {
            mediaUrls.push(uint8ToDataUrl(entries.get(resolved), guessMimeFromExt(resolved)));
          }
        }
      }

      const slideTitle = paragraphs[0] || `Slide ${slideNum}`;
      const bodyLines = paragraphs.length > 1 ? paragraphs.slice(1) : [];
      slides.push({
        number: Number(slideNum),
        title: slideTitle,
        bullets: bodyLines,
        notes,
        images: mediaUrls,
        text: [slideTitle, ...bodyLines, notes ? `\n[Speaker Notes]\n${notes}` : ""].filter(Boolean).join("\n\n")
      });
    }

    return slides.length
      ? slides
      : [{ number: 1, title: "Presentation", bullets: ["No text slides found in PPTX."], notes: "", images: [], text: "No text slides found in PPTX." }];
  }

  async function parseDocx(arrayBuffer) {
    const entries = await readZipEntries(arrayBuffer);
    const docBytes = entries.get("word/document.xml");
    if (!docBytes) {
      return [{ title: "Document", text: "Unable to read word/document.xml from this DOCX file." }];
    }

    const xml = new DOMParser().parseFromString(decodeXmlText(docBytes), "application/xml");
    const paragraphs = [];
    for (const p of xml.getElementsByTagNameNS("*", "p")) {
      const line = [...p.getElementsByTagNameNS("*", "t")].map((t) => t.textContent || "").join("").trim();
      if (line) paragraphs.push(line);
    }

    const fullText = paragraphs.join("\n\n") || "Empty DOCX document.";
    return chunkPlainText(fullText, "Section");
  }

  function chunkPlainText(text, label = "Page") {
    const clean = String(text || "").trim() || "Empty document.";
    if (/^\s*---\s*$/m.test(clean)) {
      return clean
        .split(/^\s*---\s*$/m)
        .map((part, idx) => ({ title: `Chapter ${idx + 1}`, text: part.trim() }))
        .filter((item) => item.text);
    }
    const chunks = clean.match(/[\s\S]{1,2200}/g) || [clean];
    return chunks.map((chunk, index) => ({ title: `${label} ${index + 1}`, text: chunk.trim() }));
  }

  function cleanTitleFromFilename(fileName) {
    return fileName
      .replace(/\.[^.]+$/, "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function slugify(value) {
    return String(value || "general")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "general";
  }

  function classifySection(fileName, ext, sampleText) {
    const haystack = `${fileName} ${sampleText}`.toLowerCase();

    if (/(ppt|pptx|slide|deck|lecture|keynote|seminar)/.test(haystack) || ["ppt", "pptx"].includes(ext)) {
      return { category: "Presentations", sectionFolder: "presentations", kindLabel: "Presentation Slides" };
    }
    if (/(python|javascript|typescript|java|react|html|css|sql|code|programming|algorithm|ai|ml|api|dev)/.test(haystack)) {
      return { category: "Programming & Tech", sectionFolder: "programming-tech", kindLabel: "Technical Book / Guide" };
    }
    if (/(poem|poetry|verse|sonnet|shayari|gitanjali|haiku)/.test(haystack)) {
      return { category: "Poetry", sectionFolder: "poetry", kindLabel: "Poetry Collection" };
    }
    if (/(study|exam|syllabus|notes|ncert|physics|chemistry|math|biology|course|tutorial)/.test(haystack)) {
      return { category: "Study & Notes", sectionFolder: "study-notes", kindLabel: "Study Material" };
    }
    if (/(mystery|detective|crime|thriller|holmes)/.test(haystack)) {
      return { category: "Mystery", sectionFolder: "mystery", kindLabel: "Mystery Fiction" };
    }
    if (/(sci-fi|science fiction|space|time machine|galaxy|future)/.test(haystack)) {
      return { category: "Science Fiction", sectionFolder: "science-fiction", kindLabel: "Sci-Fi Book" };
    }
    if (/(philosophy|stoic|ethics|meditation|wisdom)/.test(haystack)) {
      return { category: "Philosophy", sectionFolder: "philosophy", kindLabel: "Philosophy Book" };
    }
    if (/(story|novel|fiction|fantasy|adventure|tale)/.test(haystack)) {
      return { category: "Fiction", sectionFolder: "fiction", kindLabel: "Fiction Book" };
    }
    if (ext === "pdf") {
      return { category: "PDF Library", sectionFolder: "pdf-library", kindLabel: "PDF Document" };
    }
    if (ext === "epub") {
      return { category: "Ebooks", sectionFolder: "ebooks", kindLabel: "EPUB Ebook" };
    }
    if (ext === "docx" || ext === "doc") {
      return { category: "Documents", sectionFolder: "documents", kindLabel: "Word Document" };
    }
    return { category: "General Library", sectionFolder: "general-library", kindLabel: "Digital Book" };
  }

  function extractAsciiStrings(buffer, minLen = 6) {
    const bytes = new Uint8Array(buffer);
    const out = [];
    let current = "";
    for (let i = 0; i < bytes.length && out.length < 400; i++) {
      const b = bytes[i];
      if ((b >= 32 && b <= 126) || b === 10 || b === 13) {
        current += String.fromCharCode(b);
      } else {
        if (current.trim().length >= minLen) out.push(current.trim());
        current = "";
      }
    }
    if (current.trim().length >= minLen) out.push(current.trim());
    return out.join("\n");
  }

  async function detectAndParseFile(file, authorSlug = "author") {
    const fileName = file.name || "untitled";
    const ext = (fileName.split(".").pop() || "").toLowerCase();
    const suggestedTitle = cleanTitleFromFilename(fileName);
    let docFormat = ext || "txt";
    let chapters = [];
    let slides = null;
    let extractedAuthor = "";
    let extractedTitle = suggestedTitle;
    let sampleText = "";

    if (["txt", "md", "csv", "json", "log"].includes(ext) || file.type.startsWith("text/")) {
      const text = await file.text();
      sampleText = text.slice(0, 1200);
      if (ext === "json") {
        try {
          const pretty = JSON.stringify(JSON.parse(text), null, 2);
          chapters = chunkPlainText(pretty, "JSON Part");
        } catch {
          chapters = chunkPlainText(text, "Page");
        }
      } else {
        chapters = chunkPlainText(text, ext === "md" ? "Section" : "Page");
      }
      docFormat = ext === "md" ? "md" : "text";
    } else if (ext === "html" || ext === "htm") {
      const html = await file.text();
      const plain = stripHtmlToText(html);
      sampleText = plain.slice(0, 1200);
      chapters = chunkPlainText(plain, "Section");
      docFormat = "html";
    } else if (ext === "epub") {
      const buf = await file.arrayBuffer();
      const parsed = await parseEpub(buf, suggestedTitle);
      extractedTitle = parsed.title || suggestedTitle;
      extractedAuthor = parsed.author || "";
      chapters = parsed.chapters;
      sampleText = chapters.map((c) => c.text).join(" ").slice(0, 1200);
      docFormat = "epub";
    } else if (ext === "pptx") {
      const buf = await file.arrayBuffer();
      slides = await parsePptx(buf);
      chapters = slides.map((s) => ({ title: `Slide ${s.number}: ${s.title}`, text: s.text, slide: s }));
      sampleText = slides.map((s) => s.text).join(" ").slice(0, 1200);
      docFormat = "pptx";
    } else if (ext === "docx") {
      const buf = await file.arrayBuffer();
      chapters = await parseDocx(buf);
      sampleText = chapters.map((c) => c.text).join(" ").slice(0, 1200);
      docFormat = "docx";
    } else if (ext === "pdf" || file.type === "application/pdf") {
      docFormat = "pdf";
      chapters = [
        {
          title: "PDF Document",
          text: `${suggestedTitle}\n\nRendering embedded PDF document directly inside SansBook Reader.`
        }
      ];
    } else if (ext === "ppt" || ext === "doc") {
      const buf = await file.arrayBuffer();
      const fallbackText = extractAsciiStrings(buf);
      sampleText = fallbackText.slice(0, 1000);
      chapters = [
        {
          title: `${ext.toUpperCase()} Legacy Document`,
          text:
            fallbackText.length > 60
              ? `Preview text extracted from legacy .${ext} file (save as .${ext}x or .pdf for full formatting):\n\n${fallbackText}`
              : `Legacy .${ext} binary format detected. Convert to .${ext}x or .pdf for full slide/page formatting, or use Download below.`
        }
      ];
      docFormat = ext;
    } else {
      chapters = [{ title: "File Preview", text: `Uploaded file: ${fileName} (${Math.round(file.size / 1024)} KB)` }];
      docFormat = ext || "file";
    }

    const classification = classifySection(fileName, ext, sampleText);
    const typeFolderMap = {
      pdf: "pdfs",
      pptx: "presentations",
      ppt: "presentations",
      epub: "ebooks",
      docx: "documents",
      doc: "documents",
      md: "notes-text",
      text: "notes-text",
      html: "web-docs"
    };
    const typeFolder = typeFolderMap[docFormat] || "files";
    const safeAuthor = slugify(authorSlug);
    const folderPath = `repository/authors/${safeAuthor}/${classification.sectionFolder}/${typeFolder}`;

    return {
      fileName,
      ext,
      docFormat,
      mimeType: file.type || "application/octet-stream",
      suggestedTitle: extractedTitle,
      suggestedAuthor: extractedAuthor,
      category: classification.category,
      sectionFolder: classification.sectionFolder,
      kindLabel: classification.kindLabel,
      typeFolder,
      folderPath,
      chapters,
      slides,
      previewSummary: `${classification.kindLabel} (.${ext || docFormat}) -> Section: ${classification.category} -> Folder: ${folderPath}/`
    };
  }

  global.SansBookParser = {
    readZipEntries,
    detectAndParseFile,
    chunkPlainText,
    slugify,
    cleanTitleFromFilename
  };
})(window);
