// SansBook Live Research Papers & Tech News Aggregator
// Connects OpenAlex, Crossref, arXiv (via local /api/arxiv), Hacker News Algolia,
// DEV Community, plus optional Clarivate Web of Science API key & Google Scholar links.

(function (global) {
  const WOS_KEY_STORAGE = "sansbook.wosApiKey";

  const TOPIC_QUERIES = {
    all: {
      openalex: "artificial intelligence|large language models|quantum computing",
      crossref: "artificial intelligence machine learning quantum",
      arxiv: "",
      hn: "AI",
      devto: "ai"
    },
    "AI & LLMs": {
      openalex: "large language model|generative artificial intelligence|transformer architecture",
      crossref: "large language models generative artificial intelligence",
      arxiv: "large language model OR transformer",
      hn: "LLM",
      devto: "ai"
    },
    "Machine Learning": {
      openalex: "machine learning|reinforcement learning|deep neural network",
      crossref: "machine learning deep neural networks",
      arxiv: "machine learning OR reinforcement learning",
      hn: "machine learning",
      devto: "machinelearning"
    },
    "Quantum Computing": {
      openalex: "quantum computing|quantum error correction|qubit",
      crossref: "quantum computing qubits error correction",
      arxiv: "quantum computing OR qubit",
      hn: "quantum",
      devto: "quantum"
    },
    "Python & Software": {
      openalex: "python|software engineering|compiler|distributed systems",
      crossref: "software engineering python compiler systems",
      arxiv: "software engineering OR programming languages",
      hn: "Python",
      devto: "python"
    },
    "Robotics & Hardware": {
      openalex: "robotics|humanoid robot|neuromorphic|gpu accelerator",
      crossref: "robotics autonomous systems hardware",
      arxiv: "robotics OR autonomous OR GPU",
      hn: "robotics",
      devto: "hardware"
    }
  };

  function getWosKey() {
    try {
      return localStorage.getItem(WOS_KEY_STORAGE) || "";
    } catch {
      return "";
    }
  }

  function saveWosKey(key) {
    try {
      const clean = String(key || "").trim();
      if (clean) localStorage.setItem(WOS_KEY_STORAGE, clean);
      else localStorage.removeItem(WOS_KEY_STORAGE);
    } catch {
      // Ignore storage failures in private tabs
    }
  }

  function stripTags(raw) {
    return String(raw || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/\s+/g, " ")
      .trim();
  }

  function reconstructOpenAlexAbstract(invIndex) {
    if (!invIndex || typeof invIndex !== "object") return "";
    const words = [];
    Object.entries(invIndex).forEach(([word, positions]) => {
      if (!Array.isArray(positions)) return;
      positions.forEach((pos) => {
        words[pos] = word;
      });
    });
    return words.filter(Boolean).join(" ").trim();
  }

  function inferTopic(title, summary, fallback = "Latest Tech") {
    const text = `${title || ""} ${summary || ""}`.toLowerCase();
    if (/(quantum|qubit|qec|entanglement|superconducting qubit)/.test(text)) return "Quantum Computing";
    if (/(llm|language model|gpt|claude|gemini|rag|diffusion|transformer|agent)/.test(text)) return "AI & LLMs";
    if (/(neural|reinforcement|classification|gradient|deep learning|pytorch|dataset)/.test(text)) return "Machine Learning";
    if (/(robot|humanoid|gpu|silicon|npu|chip|fpga|hardware)/.test(text)) return "Robotics & Hardware";
    if (/(python|rust|javascript|typescript|compiler|cloud|database|api|kernel)/.test(text)) return "Python & Software";
    return fallback;
  }

  function normalizeDate(raw) {
    if (!raw) return new Date().toISOString().slice(0, 10);
    const parsed = new Date(raw);
    if (Number.isNaN(parsed.getTime())) return String(raw).slice(0, 10);
    return parsed.toISOString().slice(0, 10);
  }

  function googleScholarUrl(title, authors = []) {
    const q = [title, authors[0] || ""].filter(Boolean).join(" ").trim();
    return `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`;
  }

  function webOfScienceSearchUrl(title) {
    return `https://www.webofscience.com/wos/woscc/basic-search?q=${encodeURIComponent(title || "AI")}`;
  }

  function buildFullArticleBody(item) {
    const lines = [
      item.summary || "Full summary available at the official source link below.",
      "",
      `Source: ${item.source} (${item.kind === "paper" ? "Research Paper" : item.kind === "blog" ? "Tech Blog" : "Tech News"})`,
      `Published: ${item.published}`,
      item.venue ? `Publication / Venue: ${item.venue}` : "",
      item.authors?.length ? `Authors / Contributors: ${item.authors.join(", ")}` : "",
      item.citations != null ? `Citations / Engagement: ${item.citations}` : "",
      item.doi ? `DOI: ${item.doi}` : "",
      item.url ? `Official URL: ${item.url}` : "",
      item.pdfUrl ? `Full PDF: ${item.pdfUrl}` : ""
    ].filter((x) => x !== "");
    return lines.join("\n");
  }

  async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 8500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchOpenAlex(searchTerm, topic, page = 1) {
    const today = new Date().toISOString().slice(0, 10);
    const rawQ = searchTerm ? searchTerm.replace(/\s+OR\s+/gi, "|") : (TOPIC_QUERIES[topic] || TOPIC_QUERIES.all).openalex;
    const filter = `title_and_abstract.search:${rawQ},has_abstract:true,to_publication_date:${today}`;
    const url = `https://api.openalex.org/works?filter=${encodeURIComponent(filter)}&sort=publication_date:desc&per-page=8&page=${Math.max(1, page)}`;
    const data = await fetchJsonWithTimeout(url);
    const rows = Array.isArray(data.results) ? data.results : [];
    return rows.map((w) => {
      const title = stripTags(w.display_name || w.title || "Untitled Research Work");
      const summary = reconstructOpenAlexAbstract(w.abstract_inverted_index) || "Indexed open scholarly publication via OpenAlex.";
      const authors = (w.authorships || []).slice(0, 4).map((a) => a.author?.display_name).filter(Boolean);
      const pdfUrl = w.best_oa_location?.pdf_url || w.open_access?.oa_url || "";
      const doi = w.doi ? String(w.doi).replace(/^https?:\/\/doi\.org\//i, "") : "";
      const item = {
        id: `openalex:${String(w.id || title).split("/").pop()}`,
        kind: "paper",
        source: "OpenAlex Scholar",
        sourceBadge: "OpenAlex (250M+ Papers)",
        title,
        summary,
        topic: inferTopic(title, summary, topic === "all" ? "AI & LLMs" : topic),
        authors,
        venue: w.primary_location?.source?.display_name || "OpenAlex Scholarly Index",
        published: normalizeDate(w.publication_date || String(w.publication_year || "")),
        citations: Number(w.cited_by_count || 0),
        doi,
        url: w.doi || w.id || googleScholarUrl(title, authors),
        pdfUrl,
        scholarUrl: googleScholarUrl(title, authors),
        wosUrl: webOfScienceSearchUrl(title)
      };
      item.fullText = buildFullArticleBody(item);
      return item;
    });
  }

  async function fetchCrossref(searchTerm, topic, page = 1) {
    const today = new Date().toISOString().slice(0, 10);
    const q = searchTerm || (TOPIC_QUERIES[topic] || TOPIC_QUERIES.all).crossref;
    const offset = Math.max(0, (page - 1) * 8);
    const url = `https://api.crossref.org/works?query=${encodeURIComponent(q)}&sort=published&order=desc&rows=8&offset=${offset}&filter=from-pub-date:2025-01-01,until-pub-date:${today},has-abstract:true`;
    const data = await fetchJsonWithTimeout(url);
    const rows = (data?.message?.items || []).filter((w) => {
      const t = stripTags((Array.isArray(w.title) ? w.title[0] : w.title) || "");
      return t && !/^title pending/i.test(t);
    });
    return rows.map((w) => {
      const title = stripTags((Array.isArray(w.title) ? w.title[0] : w.title) || "Crossref DOI Publication");
      const rawAbs = stripTags(w.abstract || "");
      const summary = rawAbs || `Published in ${(w["container-title"] || [])[0] || "Peer-reviewed Journal"} (DOI: ${w.DOI || "registered"}).`;
      const authors = (w.author || []).slice(0, 4).map((a) => [a.given, a.family].filter(Boolean).join(" ").trim()).filter(Boolean);
      const dateParts = w.published?.["date-parts"]?.[0] || w.created?.["date-parts"]?.[0] || [];
      const isoDate = dateParts.length
        ? `${dateParts[0]}-${String(dateParts[1] || 1).padStart(2, "0")}-${String(dateParts[2] || 1).padStart(2, "0")}`
        : normalizeDate("");
      const item = {
        id: `crossref:${w.DOI || title.slice(0, 30)}`,
        kind: "paper",
        source: "Crossref DOI",
        sourceBadge: "Crossref Official",
        title,
        summary,
        topic: inferTopic(title, summary, topic === "all" ? "Machine Learning" : topic),
        authors,
        venue: (w["container-title"] || [])[0] || w.publisher || "Academic Journal",
        published: normalizeDate(isoDate),
        citations: Number(w["is-referenced-by-count"] || 0),
        doi: w.DOI || "",
        url: w.URL || (w.DOI ? `https://doi.org/${w.DOI}` : googleScholarUrl(title, authors)),
        pdfUrl: (w.link || []).find((l) => l["content-type"] === "application/pdf")?.URL || "",
        scholarUrl: googleScholarUrl(title, authors),
        wosUrl: webOfScienceSearchUrl(title)
      };
      item.fullText = buildFullArticleBody(item);
      return item;
    });
  }

  async function fetchArxivLocal(searchTerm, topic) {
    const q = searchTerm || (TOPIC_QUERIES[topic] || TOPIC_QUERIES.all).arxiv;
    const url = `/api/arxiv?q=${encodeURIComponent(q)}&max=6`;
    const data = await fetchJsonWithTimeout(url);
    if (!data?.ok) throw new Error(data?.error || "arXiv feed unavailable");
    return (data.items || []).map((w) => {
      const item = {
        id: w.id,
        kind: "paper",
        source: "arXiv",
        sourceBadge: "arXiv Preprints",
        title: w.title,
        summary: w.summary,
        topic: inferTopic(w.title, w.summary, topic === "all" ? "AI & LLMs" : topic),
        authors: w.authors || [],
        venue: `arXiv (${w.category || "cs.AI"})`,
        published: normalizeDate(w.published),
        citations: 0,
        doi: "",
        url: w.url,
        pdfUrl: w.pdfUrl || w.pdf_url || w.url,
        scholarUrl: googleScholarUrl(w.title, w.authors || []),
        wosUrl: webOfScienceSearchUrl(w.title)
      };
      item.fullText = buildFullArticleBody(item);
      return item;
    });
  }

  async function fetchHackerNews(searchTerm, topic, page = 1) {
    const q = searchTerm || (TOPIC_QUERIES[topic] || TOPIC_QUERIES.all).hn;
    const url = `https://hn.algolia.com/api/v1/search_by_date?tags=story&query=${encodeURIComponent(q)}&hitsPerPage=8&page=${Math.max(0, page - 1)}`;
    const data = await fetchJsonWithTimeout(url);
    const hits = Array.isArray(data.hits) ? data.hits : [];
    return hits
      .filter((h) => h.title && (h.url || h.objectID))
      .map((h) => {
        const title = stripTags(h.title);
        const articleUrl = h.url || `https://news.ycombinator.com/item?id=${h.objectID}`;
        const summary = stripTags(h.story_text || "") || `Trending developer & technology story discussed on Hacker News (${h.num_comments || 0} comments, ${h.points || 0} points). Open the linked technical writeup or discuss why this technology emerged below.`;
        const item = {
          id: `hn:${h.objectID}`,
          kind: "news",
          source: "Hacker News Tech",
          sourceBadge: "HN Tech Pulse",
          title,
          summary,
          topic: inferTopic(title, summary, "Python & Software"),
          authors: h.author ? [h.author] : ["Tech Community"],
          venue: (() => {
            try {
              return new URL(articleUrl).hostname.replace(/^www\./, "");
            } catch {
              return "news.ycombinator.com";
            }
          })(),
          published: normalizeDate(h.created_at),
          citations: Number(h.points || 0),
          doi: "",
          url: articleUrl,
          pdfUrl: "",
          scholarUrl: googleScholarUrl(title, []),
          wosUrl: webOfScienceSearchUrl(title)
        };
        item.fullText = buildFullArticleBody(item);
        return item;
      });
  }

  async function fetchDevTo(searchTerm, topic, page = 1) {
    const tag = searchTerm ? encodeURIComponent(searchTerm.split(/\s+/)[0].toLowerCase()) : encodeURIComponent((TOPIC_QUERIES[topic] || TOPIC_QUERIES.all).devto);
    const url = `https://dev.to/api/articles?tag=${tag}&per_page=6&page=${Math.max(1, page)}`;
    const rows = await fetchJsonWithTimeout(url);
    if (!Array.isArray(rows)) return [];
    return rows.map((a) => {
      const title = stripTags(a.title);
      const summary = stripTags(a.description || "") || "Developer technical blog article via DEV Community.";
      const item = {
        id: `devto:${a.id}`,
        kind: "blog",
        source: "DEV Engineering Blog",
        sourceBadge: "Tech Blog",
        title,
        summary,
        topic: inferTopic(title, `${summary} ${(a.tag_list || []).join(" ")}`, "Python & Software"),
        authors: a.user?.name ? [a.user.name] : ["DEV Author"],
        venue: `DEV Community (${a.reading_time_minutes || 3} min read)`,
        published: normalizeDate(a.published_timestamp || a.published_at),
        citations: Number(a.public_reactions_count || 0),
        doi: "",
        url: a.url,
        pdfUrl: "",
        scholarUrl: googleScholarUrl(title, a.user?.name ? [a.user.name] : []),
        wosUrl: webOfScienceSearchUrl(title)
      };
      item.fullText = buildFullArticleBody(item);
      return item;
    });
  }

  async function fetchWosLocal(searchTerm, topic, wosKey) {
    const q = searchTerm || (TOPIC_QUERIES[topic] || TOPIC_QUERIES.all).crossref;
    const data = await fetchJsonWithTimeout(`/api/wos?q=${encodeURIComponent(q)}&max=6`, {
      headers: { "X-Wos-Api-Key": wosKey }
    });
    if (!data?.ok) throw new Error(data?.message || data?.error || "Web of Science unavailable");
    return (data.items || []).map((w) => {
      const item = {
        id: w.id,
        kind: "paper",
        source: "Web of Science",
        sourceBadge: "Clarivate WoS",
        title: w.title,
        summary: `Indexed in ${w.venue || "Web of Science Core Collection"}${w.doi ? ` (DOI: ${w.doi})` : ""}.`,
        topic: inferTopic(w.title, w.venue || "", "AI & LLMs"),
        authors: w.authors || [],
        venue: w.venue || "Web of Science",
        published: normalizeDate(w.published),
        citations: 0,
        doi: w.doi || "",
        url: w.url,
        pdfUrl: w.doi ? `https://doi.org/${w.doi}` : "",
        scholarUrl: googleScholarUrl(w.title, w.authors || []),
        wosUrl: w.url
      };
      item.fullText = buildFullArticleBody(item);
      return item;
    });
  }

  async function fetchAllFeeds({ query = "", topic = "all", hasLocalApi = false, page = 1 } = {}) {
    const cleanQ = String(query || "").trim();
    const wosKey = getWosKey();
    const safePage = Math.max(1, Number(page) || 1);

    const jobs = [
      { key: "openalex", label: "OpenAlex (Scholar Index)", fn: () => fetchOpenAlex(cleanQ, topic, safePage) },
      { key: "crossref", label: "Crossref (DOI Journals)", fn: () => fetchCrossref(cleanQ, topic, safePage) },
      { key: "hn", label: "Hacker News (Tech Pulse)", fn: () => fetchHackerNews(cleanQ, topic, safePage) },
      { key: "devto", label: "DEV.to (Tech Blogs)", fn: () => fetchDevTo(cleanQ, topic, safePage) }
    ];

    if (hasLocalApi) {
      jobs.push({ key: "arxiv", label: "arXiv Official API", fn: () => fetchArxivLocal(cleanQ, topic) });
    }
    if (hasLocalApi && wosKey) {
      jobs.push({ key: "wos", label: "Web of Science API", fn: () => fetchWosLocal(cleanQ, topic, wosKey) });
    }

    const settled = await Promise.allSettled(jobs.map((j) => j.fn()));
    const statuses = [];
    const items = [];
    const seenTitles = new Set();

    settled.forEach((res, idx) => {
      const meta = jobs[idx];
      if (res.status === "fulfilled") {
        const list = res.value || [];
        statuses.push({ key: meta.key, label: meta.label, ok: true, count: list.length });
        list.forEach((item) => {
          const norm = item.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 72);
          if (!seenTitles.has(norm)) {
            seenTitles.add(norm);
            items.push(item);
          }
        });
      } else {
        statuses.push({ key: meta.key, label: meta.label, ok: false, count: 0, error: res.reason?.message || "Failed" });
      }
    });

    if (!hasLocalApi) {
      statuses.push({ key: "arxiv", label: "arXiv via OpenAlex Index", ok: true, count: 0, note: "Active via OpenAlex in static mode" });
    }
    if (!wosKey) {
      statuses.push({ key: "wos", label: "Web of Science (Clarivate)", ok: false, requiresKey: true, count: 0, note: "Add optional Clarivate API key" });
    }
    statuses.push({ key: "scholar", label: "Google Scholar (Direct Search Links)", ok: true, linkOnly: true, note: "No public Google Scholar API; instant search links attached" });

    items.sort((a, b) => String(b.published || "").localeCompare(String(a.published || "")));
    return { items, statuses, fetchedAt: new Date().toISOString() };
  }

  global.SansBookNews = {
    getWosKey,
    saveWosKey,
    reconstructOpenAlexAbstract,
    googleScholarUrl,
    webOfScienceSearchUrl,
    inferTopic,
    fetchAllFeeds
  };
})(window);
