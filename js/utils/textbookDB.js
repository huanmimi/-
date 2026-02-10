/**
 * IndexedDB 存储教科书数据（支持大数据，避免 LocalStorage 容量限制）
 */
const DB_NAME = "LuckyTextbookDB";
const DB_VERSION = 2;
const STORE_BOOKS = "books";
const STORE_IMPORT_DRAFT = "importDraft";
const DRAFT_KEY = "current";

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_BOOKS)) {
        const store = db.createObjectStore(STORE_BOOKS, { keyPath: "id" });
        store.createIndex("importedAt", "importedAt", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_IMPORT_DRAFT)) {
        db.createObjectStore(STORE_IMPORT_DRAFT, { keyPath: "id" });
      }
    };
  });
  return dbPromise;
}

export const BookStorage = {
  async addBook(bookData) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_BOOKS, "readwrite");
      const store = tx.objectStore(STORE_BOOKS);
      const data = {
        ...bookData,
        id: bookData.id || `book_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`,
        importedAt: bookData.importedAt || new Date().toISOString(),
      };
      const req = store.add(data);
      req.onsuccess = () => resolve(data.id);
      req.onerror = () => reject(req.error);
    });
  },

  async getBook(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_BOOKS, "readonly");
      const req = tx.objectStore(STORE_BOOKS).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  },

  async getAllBooks() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_BOOKS, "readonly");
      const req = tx.objectStore(STORE_BOOKS).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  },

  async updateBook(id, updates) {
    const book = await this.getBook(id);
    if (!book) throw new Error("Book not found");
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_BOOKS, "readwrite");
      const merged = { ...book, ...updates };
      const req = tx.objectStore(STORE_BOOKS).put(merged);
      req.onsuccess = () => resolve(merged);
      req.onerror = () => reject(req.error);
    });
  },

  async updateProgress(bookId, progress) {
    const book = await this.getBook(bookId);
    if (!book) return null;
    return this.updateBook(bookId, {
      progress: { ...(book.progress || {}), ...progress },
    });
  },

  async deleteBook(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_BOOKS, "readwrite");
      const req = tx.objectStore(STORE_BOOKS).delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  },

  /** 导出单本书为 JSON 备份 */
  async exportBook(id) {
    const book = await this.getBook(id);
    if (!book) return null;
    return JSON.stringify(book, null, 2);
  },

  /** 检测存储是否接近满（Quota） */
  async checkQuota() {
    if (!navigator.storage || !navigator.storage.estimate) return { ok: true };
    const estimate = await navigator.storage.estimate();
    const usage = estimate.usage || 0;
    const quota = estimate.quota || 0;
    const ok = quota > 0 && usage < quota * 0.9;
    return { ok, usage, quota };
  },

  /** 导入草稿（大数据用 IndexedDB，避免 localStorage 5MB 限制） */
  async saveImportDraft(draft) {
    if (!draft?.parsed || !Array.isArray(draft.parsed.units)) return;
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_IMPORT_DRAFT, "readwrite");
      const store = tx.objectStore(STORE_IMPORT_DRAFT);
      const data = { id: DRAFT_KEY, ...draft, step: Math.max(2, Math.min(4, draft.step || 2)) };
      const req = store.put(data);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  },

  async getImportDraft() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_IMPORT_DRAFT, "readonly");
      const req = tx.objectStore(STORE_IMPORT_DRAFT).get(DRAFT_KEY);
      req.onsuccess = () => {
        const d = req.result;
        if (!d?.parsed?.units) return resolve(null);
        resolve({
          step: Math.max(2, Math.min(4, d.step || 2)),
          parsed: d.parsed,
          editingUnitIndex: d.editingUnitIndex ?? 1,
          fileName: d.fileName || "",
        });
      };
      req.onerror = () => reject(req.error);
    });
  },

  async clearImportDraft() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_IMPORT_DRAFT, "readwrite");
      const req = tx.objectStore(STORE_IMPORT_DRAFT).delete(DRAFT_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  },
};
