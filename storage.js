const KEY = 'lr2_cache';
const LAST = 'lr2_last';

window.LR2Storage = {
  loadAll() {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  },

  saveAll(obj) {
    localStorage.setItem(KEY, JSON.stringify(obj));
  },

  load(key) {
    return this.loadAll()[key] || null;
  },

  saveFile(file, cd) {
    const key = file.name;

    const all = this.loadAll();
    all[key] = cd;
    this.saveAll(all);

    localStorage.setItem(LAST, key);
    return key;
  },

  loadLast() {
    const key = localStorage.getItem(LAST);
    if (!key) return null;
    return this.loadAll()[key] || null;
  },

  keys() {
    return Object.keys(this.loadAll());
  }
};