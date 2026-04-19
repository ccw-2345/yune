'use strict';

window.LR2Loader = {
  async fromDBFile(file) {
    const buf = await file.arrayBuffer();
    const SQL = await initSqlJs();
    const db = new SQL.Database(new Uint8Array(buf));

    const rows = db.exec(`SELECT hash, clear FROM score`);
    if (!rows.length) return {};

    return Object.fromEntries(rows[0].values);
  },

  async fromXMLFile(file) {
    const text = await file.text();

    const t = text.substring(
      text.indexOf('<scorelist>'),
      text.indexOf('</scorelist>') + 12
    );

    const xml = new DOMParser().parseFromString(t, 'text/xml');

    const cd = {};
    for (const score of xml.children[0].children) {
      const hash = score.querySelector('hash').textContent;
      const clear = +score.querySelector('clear').textContent;
      cd[hash] = clear;
    }
    return cd;
  }
};