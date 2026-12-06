// SansBook AI & LLM Engine
// Supports: Built-In Instant AI (offline), Supabase Edge Function (ai-assistant),
// Google Gemini, OpenAI / Groq / OpenRouter, and Local Ollama.

(function (global) {
  const CONFIG_KEY = "sansbook.aiConfig";
  const STOP_WORDS = new Set([
    "the", "and", "that", "have", "for", "not", "with", "you", "this", "but", "his", "from",
    "they", "say", "her", "she", "will", "one", "all", "would", "there", "their", "what",
    "out", "about", "who", "get", "which", "when", "make", "can", "like", "time", "just",
    "him", "know", "take", "into", "year", "your", "good", "some", "could", "them", "see",
    "other", "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
    "are", "was", "were", "been", "has", "had", "does", "did", "how", "why", "where", "into"
  ]);

  const DEFAULT_CONFIG = {
    provider: "auto", // auto | builtin | gemini | openai | ollama
    apiKey: "",
    model: "gemini-2.5-flash",
    endpoint: "https://api.openai.com/v1/chat/completions",
    ollamaUrl: "http://localhost:11434/api/chat",
    ollamaModel: "llama3.2"
  };

  function getConfig() {
    try {
      const raw = localStorage.getItem(CONFIG_KEY);
      return raw ? { ...DEFAULT_CONFIG, ...JSON.parse(raw) } : { ...DEFAULT_CONFIG };
    } catch {
      return { ...DEFAULT_CONFIG };
    }
  }

  function saveConfig(next) {
    const merged = { ...getConfig(), ...next };
    localStorage.setItem(CONFIG_KEY, JSON.stringify(merged));
    return merged;
  }

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  }

  function splitSentences(text) {
    return String(text || "")
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 18);
  }

  function scoreSentences(text, query = "") {
    const sentences = splitSentences(text);
    if (!sentences.length) return [];

    const freq = new Map();
    tokenize(text).forEach((w) => freq.set(w, (freq.get(w) || 0) + 1));
    const qTokens = new Set(tokenize(query));

    return sentences
      .map((sentence, idx) => {
        const words = tokenize(sentence);
        let score = words.reduce((sum, w) => sum + (freq.get(w) || 0), 0) / Math.max(4, words.length);
        if (qTokens.size) {
          let hits = 0;
          words.forEach((w) => { if (qTokens.has(w)) hits++; });
          score += hits * 4;
        }
        if (idx === 0) score += 0.6;
        return { sentence, score, idx };
      })
      .sort((a, b) => b.score - a.score);
  }

  function extractTopKeywords(text, limit = 5) {
    const freq = new Map();
    tokenize(text).forEach((w) => freq.set(w, (freq.get(w) || 0) + 1));
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([word]) => word);
  }

  function buildBookContext(book, currentPage = 0) {
    const chapters = Array.isArray(book.chapters) ? book.chapters : [];
    const header = `Title: ${book.title}\nAuthor: ${book.author}\nCategory: ${book.category}\nDescription: ${book.description || ""}\nCurrent Section (${currentPage + 1}/${chapters.length}): ${chapters[currentPage]?.title || ""}`;
    const body = chapters
      .map((ch, idx) => `--- [Section ${idx + 1}: ${ch.title || `Section ${idx + 1}`}] ---\n${String(ch.text || "").slice(0, 3500)}`)
      .join("\n\n");
    return `${header}\n\n${body}`.slice(0, 14000);
  }

  // BUILT-IN INSTANT AI FALLBACK (Zero API Key)
  function localBookTask({ task, book, currentPage = 0, prompt = "" }) {
    const chapters = Array.isArray(book.chapters) ? book.chapters : [];
    const currentCh = chapters[currentPage] || chapters[0] || { title: "Section 1", text: book.description || "" };
    const fullText = chapters.map((c) => c.text || "").join("\n\n");

    if (task === "summarize_section") {
      const ranked = scoreSentences(currentCh.text || "").slice(0, 4).sort((a, b) => a.idx - b.idx);
      const bullets = ranked.length
        ? ranked.map((r) => `• ${r.sentence}`).join("\n")
        : `• ${String(currentCh.text || book.description || "No text found.").slice(0, 260)}`;
      const keywords = extractTopKeywords(currentCh.text || "", 4);
      return {
        provider: "Built-In Smart AI",
        reply: `Summary of "${currentCh.title || `Section ${currentPage + 1}`}" (${book.title}):\n\n${bullets}\n\nKey Topics: ${keywords.length ? keywords.join(", ") : book.category}`
      };
    }

    if (task === "summarize_book" || task === "takeaways") {
      const bullets = chapters.slice(0, 6).map((ch, idx) => {
        const best = scoreSentences(ch.text || "")[0]?.sentence || String(ch.text || "").slice(0, 180);
        return `• ${ch.title || `Section ${idx + 1}`}: ${best}`;
      });
      return {
        provider: "Built-In Smart AI",
        reply: `${task === "takeaways" ? "Key Takeaways" : "Book Overview"} — ${book.title} by ${book.author}:\n\n${bullets.join("\n")}`
      };
    }

    if (task === "quiz") {
      const items = [];
      chapters.slice(0, 4).forEach((ch, idx) => {
        const best = scoreSentences(ch.text || "")[0]?.sentence;
        if (best) {
          const keywords = extractTopKeywords(best, 2);
          items.push(
            `Q${items.length + 1} (Section ${idx + 1} — ${ch.title || "Part"}): What does this section explain about "${keywords[0] || book.category}"?\nAnswer hint: ${best}`
          );
        }
      });
      return {
        provider: "Built-In Smart AI",
        reply: items.length
          ? `Study Quiz for "${book.title}":\n\n${items.join("\n\n")}`
          : `Not enough text yet in "${book.title}" to generate quiz questions.`
      };
    }

    if (task === "explain") {
      const ranked = scoreSentences(currentCh.text || "").slice(0, 3).sort((a, b) => a.idx - b.idx);
      const plain = ranked.map((r) => r.sentence).join(" ") || String(currentCh.text || "").slice(0, 300);
      return {
        provider: "Built-In Smart AI",
        reply: `Plain-Language Explanation (${currentCh.title || `Section ${currentPage + 1}`}):\n\nIn simple terms, this passage focuses on ${extractTopKeywords(currentCh.text || "", 3).join(", ") || book.category}.\n\nCore idea: ${plain}`
      };
    }

    // Q&A over all book sections
    const qTokens = tokenize(prompt);
    const matches = [];
    chapters.forEach((ch, idx) => {
      const scored = scoreSentences(ch.text || "", prompt);
      if (scored.length) {
        const top = scored[0];
        const overlap = qTokens.filter((w) => top.sentence.toLowerCase().includes(w)).length;
        matches.push({ idx, title: ch.title || `Section ${idx + 1}`, sentence: top.sentence, score: top.score + overlap * 5 });
      }
    });
    matches.sort((a, b) => b.score - a.score);
    const best = matches.slice(0, 3);
    if (!best.length) {
      return {
        provider: "Built-In Smart AI",
        reply: `I scanned "${book.title}" (${chapters.length} sections), and found general context: ${book.description}`
      };
    }
    return {
      provider: "Built-In Smart AI",
      reply: `Based on "${book.title}":\n\n${best.map((m) => `• [Section ${m.idx + 1}: ${m.title}] ${m.sentence}`).join("\n\n")}\n\nTip: Configure Gemini, OpenAI, or Local Ollama in AI Settings for deeper conversational answers.`
    };
  }

  function localLibrarian(books, query) {
    const qTokens = tokenize(query);
    const scored = books
      .map((book) => {
        const text = `${book.title} ${book.author} ${book.category} ${(book.tags || []).join(" ")} ${book.description} ${(book.chapters || []).map((c) => c.text || "").join(" ")}`.toLowerCase();
        let hits = 0;
        qTokens.forEach((w) => {
          if (text.includes(w)) hits += 2;
          if (book.title.toLowerCase().includes(w) || book.category.toLowerCase().includes(w)) hits += 3;
        });
        return { book, hits };
      })
      .sort((a, b) => b.hits - a.hits || (b.book.views || 0) - (a.book.views || 0));

    const picks = (scored[0]?.hits > 0 ? scored.filter((x) => x.hits > 0) : scored).slice(0, 4);
    if (!picks.length) {
      return { provider: "Built-In Smart AI", reply: "No books found in the catalog yet.", books: [] };
    }
    return {
      provider: "Built-In Smart AI",
      books: picks.map((p) => p.book),
      reply: `Top Archive Matches for "${query}":\n\n${picks
        .map((p, idx) => `${idx + 1}. ${p.book.title} by ${p.book.author} [${p.book.category}] — ${p.book.description}`)
        .join("\n")}`
    };
  }

  function localAutoMetadata(title, sections) {
    const text = sections.map((s) => `${s.title || ""} ${s.text || ""}`).join(" ").trim();
    const keywords = extractTopKeywords(`${title} ${text}`, 5);
    const firstSentence = splitSentences(text)[0] || `A curated digital edition of ${title || "this work"}.`;
    return {
      description: firstSentence.slice(0, 220),
      tags: keywords.join(", "),
      provider: "Built-In Smart AI"
    };
  }

  // EXTERNAL LLM & SUPABASE EDGE CALLERS
  async function callLLM({ prompt, systemPrompt, context, supabaseClient, isGuest }) {
    const cfg = getConfig();

    if (cfg.provider === "gemini" && cfg.apiKey) {
      const model = cfg.model || "gemini-2.5-flash";
      const userMsg = context ? `Context:\n${context}\n\nRequest:\n${prompt}` : prompt;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
            contents: [{ role: "user", parts: [{ text: userMsg }] }]
          })
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || "Gemini API error");
      return { provider: `Gemini (${model})`, reply: data?.candidates?.[0]?.content?.parts?.[0]?.text || "" };
    }

    if (cfg.provider === "openai" && cfg.apiKey) {
      const endpoint = cfg.endpoint || "https://api.openai.com/v1/chat/completions";
      const model = cfg.model || "gpt-4o-mini";
      const userMsg = context ? `Context:\n${context}\n\nRequest:\n${prompt}` : prompt;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model,
          messages: [
            ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
            { role: "user", content: userMsg }
          ]
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || "OpenAI-compatible API error");
      return { provider: `LLM (${model})`, reply: data?.choices?.[0]?.message?.content || "" };
    }

    if (cfg.provider === "ollama") {
      const url = cfg.ollamaUrl || "http://localhost:11434/api/chat";
      const model = cfg.ollamaModel || "llama3.2";
      const userMsg = context ? `Context:\n${context}\n\nRequest:\n${prompt}` : prompt;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          stream: false,
          messages: [
            ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
            { role: "user", content: userMsg }
          ]
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Ollama connection failed");
      return { provider: `Ollama (${model})`, reply: data?.message?.content || "" };
    }

    // Try Supabase Cloud Edge Function (when signed in and provider === 'auto')
    if (cfg.provider === "auto" && supabaseClient && !isGuest) {
      try {
        const { data, error } = await supabaseClient.functions.invoke("ai-assistant", {
          body: { prompt, systemPrompt, context }
        });
        if (!error && data?.configured && data?.reply) {
          return { provider: data.provider || "Cloud Edge AI", reply: data.reply };
        }
      } catch {
        // Silently fall back to Built-In AI when edge secret is not configured
      }
    }

    return null;
  }

  async function runBookAction({ task, book, currentPage = 0, prompt = "", supabaseClient = null, isGuest = true }) {
    const cfg = getConfig();
    if (cfg.provider !== "builtin") {
      const taskPrompts = {
        summarize_section: `Summarize Section ${currentPage + 1} concisely in 4 bullet points and list key themes.`,
        summarize_book: "Provide a clear overview summary of this entire book based on its sections.",
        takeaways: "List the 5 most important takeaways and lessons from this book.",
        quiz: "Create 3 short reading-comprehension questions with brief answers based only on this book.",
        explain: `Explain Section ${currentPage + 1} in simple, easy-to-understand language.`,
        qa: prompt
      };
      const llm = await callLLM({
        prompt: taskPrompts[task] || prompt,
        systemPrompt: "You are SansBook AI Reading Assistant. Answer accurately using the provided book context and cite section numbers.",
        context: buildBookContext(book, currentPage),
        supabaseClient,
        isGuest
      });
      if (llm) return llm;
    }
    return localBookTask({ task, book, currentPage, prompt });
  }

  async function askLibrarian({ books, query, supabaseClient = null, isGuest = true }) {
    const cfg = getConfig();
    const localResult = localLibrarian(books, query);
    if (cfg.provider !== "builtin") {
      const catalogContext = books
        .slice(0, 25)
        .map((b, i) => `${i + 1}. "${b.title}" by ${b.author} [${b.category}] (${b.doc_format || "text"}): ${b.description}`)
        .join("\n");
      const llm = await callLLM({
        prompt: query,
        systemPrompt: "You are SansBook AI Librarian. Recommend matching books from the catalog context and explain why.",
        context: catalogContext,
        supabaseClient,
        isGuest
      });
      if (llm) return { ...llm, books: localResult.books };
    }
    return localResult;
  }

  async function autoFillMetadata({ title, sections, supabaseClient = null, isGuest = true }) {
    const cfg = getConfig();
    const fallback = localAutoMetadata(title, sections);
    if (cfg.provider !== "builtin") {
      const sample = sections.map((s) => `${s.title}: ${s.text}`).join("\n\n").slice(0, 6000);
      try {
        const llm = await callLLM({
          prompt: `Return JSON with keys "description" (1-2 sentences) and "tags" (comma-separated 4 tags) for book "${title}".`,
          systemPrompt: "Return valid raw JSON only.",
          context: sample,
          supabaseClient,
          isGuest
        });
        if (llm?.reply) {
          const match = llm.reply.match(/\{[\s\S]*\}/);
          if (match) {
            const parsed = JSON.parse(match[0]);
            return {
              description: parsed.description || fallback.description,
              tags: Array.isArray(parsed.tags) ? parsed.tags.join(", ") : (parsed.tags || fallback.tags),
              provider: llm.provider
            };
          }
        }
      } catch {
        // Fallback to local
      }
    }
    return fallback;
  }

  global.SansBookAI = {
    getConfig,
    saveConfig,
    runBookAction,
    askLibrarian,
    autoFillMetadata,
    localBookTask
  };
})(window);
