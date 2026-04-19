// Required HTML elements
/*
<input type="radio" id="isDB" name="method">
<input type="radio" id="isXML" name="method">
<div id="methodDB"><input id="dbFile" type="file"></div>
<div id="methodXML"><input id="XMLFile" type="file"></div>
<select id="cacheKeySelect"></select>
*/

'use strict';

window.initFileUploaderUI = (onUpload) => {
  const dbFile = document.getElementById('dbFile');
  const XMLFile = document.getElementById('XMLFile');
  const keySelect = document.getElementById('cacheKeySelect');

  const isDB = document.getElementById('isDB');
  const isXML = document.getElementById('isXML');
  const methodDB = document.getElementById('methodDB');
  const methodXML = document.getElementById('methodXML');

  const updateMethodUI = () => {
    const dbMode = isDB.checked;

    methodDB.style.display = dbMode ? '' : 'none';
    methodXML.style.display = dbMode ? 'none' : '';

    dbFile.disabled = !dbMode;
    XMLFile.disabled = dbMode;
  };

  if (isDB && isXML && methodDB && methodXML) {
    isDB.onchange = updateMethodUI;
    isXML.onchange = updateMethodUI;
    updateMethodUI();
  }

  const initKeySelector = () => {
    const keys = LR2Storage.keys();

    if (!keys.length) {
      keySelect.style.display = 'none';
      return;
    }

    keySelect.replaceChildren();

    for (const key of keys) {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = key;
      keySelect.appendChild(opt);
    }

    const last = localStorage.getItem('lr2_last');
    if (last && keys.includes(last)) {
      keySelect.value = last;
    }

    keySelect.style.display = '';
  };

  keySelect.addEventListener('change', async () => {
    const key = keySelect.value;
    localStorage.setItem('lr2_last', key);

    const cd = LR2Storage.load(key);
    if (cd) await onUpload(cd);
  });

  dbFile.onchange = async () => {
    const file = dbFile.files[0];
    dbFile.disabled = true;

    try {
      const cd = await LR2Loader.fromDBFile(file);
      LR2Storage.saveFile(file, cd);
      await onUpload(cd);
    } catch (e) {
      console.error(e);
    }

    dbFile.disabled = false;
    initKeySelector();
  };

  XMLFile.onchange = async () => {
    const file = XMLFile.files[0];
    XMLFile.disabled = true;

    try {
      const cd = await LR2Loader.fromXMLFile(file);
      LR2Storage.saveFile(file, cd);
      await onUpload(cd);
    } catch (e) {
      console.error(e);
    }

    XMLFile.disabled = false;
    initKeySelector();
  };

  methodXML.style.display = 'none';

  (async () => {
    initKeySelector();

    const cd = LR2Storage.loadLast();
    if (cd) await onUpload(cd);
  })();
};