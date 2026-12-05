// SansBook File Storage (IndexedDB + Optional Local Disk Server Sync)

(function (global) {
  const DB_NAME = "sansbook_files_db";
  const STORE_NAME = "files";
  let dbPromise = null;
  let serverAvailable = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB not available"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function saveFileBlob(bookId, file, folderPath) {
    const buf = await file.arrayBuffer();
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put({
          id: bookId,
          name: file.name,
          type: file.type || "application/octet-stream",
          size: file.size,
          folderPath: folderPath || "",
          buffer: buf,
          updatedAt: new Date().toISOString()
        });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // IndexedDB unavailable in restricted environments; non-fatal
    }

    // Optional physical disk sync if server.py is running
    let serverUrl = null;
    if (await checkDiskServer()) {
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "X-Book-Id": bookId,
            "X-Folder-Path": encodeURIComponent(folderPath || "repository/general"),
            "X-File-Name": encodeURIComponent(file.name || "file.bin"),
            "Content-Type": "application/octet-stream"
          },
          body: buf
        });
        if (res.ok) {
          const data = await res.json();
          serverUrl = data.url || null;
        }
      } catch {
        // Ignore server sync error and rely on IndexedDB
      }
    }
    return serverUrl;
  }

  async function getFileRecord(bookId) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(bookId);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async function getFileObjectUrl(bookId) {
    const rec = await getFileRecord(bookId);
    if (!rec || !rec.buffer) return null;
    const blob = new Blob([rec.buffer], { type: rec.type || "application/octet-stream" });
    return URL.createObjectURL(blob);
  }

  async function deleteFileBlob(bookId, diskPath) {
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(bookId);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Ignore
    }

    if (diskPath && (await checkDiskServer())) {
      try {
        await fetch(`/api/delete?path=${encodeURIComponent(diskPath)}`, { method: "DELETE" });
      } catch {
        // Ignore
      }
    }
  }

  async function clearAllBlobs() {
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Ignore
    }
  }

  async function checkDiskServer() {
    if (serverAvailable !== null) return serverAvailable;
    const isLocalHost = ["127.0.0.1", "localhost"].includes(window.location.hostname);
    if (!isLocalHost) {
      serverAvailable = false;
      return false;
    }
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      serverAvailable = res.ok;
    } catch {
      serverAvailable = false;
    }
    return serverAvailable;
  }

  global.SansBookStorage = {
    saveFileBlob,
    getFileRecord,
    getFileObjectUrl,
    deleteFileBlob,
    clearAllBlobs,
    checkDiskServer
  };
})(window);
