/**
 * API Data Penerima Manfaat — Google Apps Script
 * Deploy sebagai Web App (Execute as: Me, Who has access: Anyone)
 *
 * Setiap perubahan (Tambah / Ubah / Hapus) dari web otomatis tersimpan ke Google Sheets.
 */
const SHEET_NAME = 'PENERIMA MANFAAT';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  if (!ss) throw new Error('Script harus dibuka dari Google Sheet (Extensions → Apps Script)');
  const sheets = ss.getSheets();
  // Cocokkan nama tanpa peduli huruf besar/kecil & spasi; jika tidak ada, pakai sheet pertama
  return sheets.find(x => x.getName().trim().toUpperCase() === SHEET_NAME) || sheets[0];
}

/** Jalankan SEKALI dari editor: menambah kolom ID unik di kolom A */
function setup() {
  const s = sheet_();
  if (s.getLastRow() === 0) {
    s.getRange(1, 1).setValue('ID').setFontWeight('bold');
    return;
  }
  if (String(s.getRange(1, 1).getValue()).trim() === 'ID') return;
  s.insertColumnBefore(1);
  s.getRange(1, 1).setValue('ID').setFontWeight('bold');
  const n = s.getLastRow() - 1;
  if (n > 0) s.getRange(2, 1, n, 1).setValues(Array.from({ length: n }, () => [Utilities.getUuid()]));
}

function headers_(s) {
  const lastCol = s.getLastColumn();
  if (lastCol < 1 || s.getLastRow() < 1) return [];
  return s.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h || '').trim());
}

function rowOf_(s, id) {
  const n = s.getLastRow() - 1;
  if (n < 1) throw new Error('Data kosong');
  const ids = s.getRange(2, 1, n, 1).getValues().flat().map(v => String(v));
  const i = ids.indexOf(String(id));
  if (i < 0) throw new Error('ID tidak ditemukan: ' + id);
  return i + 2;
}

function list_() {
  const ss = SpreadsheetApp.getActive();
  const s = sheet_();
  const v = s.getDataRange().getValues();
  if (!v || v.length === 0) {
    return {
      ok: true,
      spreadsheetName: ss.getName(),
      sheetName: s.getName(),
      headers: [],
      rows: [],
      syncedAt: new Date().toISOString(),
    };
  }
  const h = v.shift().map(k => String(k || '').trim());
  const rows = v
    .filter(r => r.some(cell => cell !== '' && cell !== null && cell !== undefined))
    .map(r => Object.fromEntries(h.map((k, i) => [k, r[i]])));

  return {
    ok: true,
    spreadsheetName: ss.getName(),
    sheetName: s.getName(),
    headers: h,
    rows,
    syncedAt: new Date().toISOString(),
  };
}

function create_(d) {
  const s = sheet_();
  let h = headers_(s);
  if (h.length === 0) {
    setup();
    h = headers_(s);
  }
  if (!h.includes('ID')) {
    setup();
    h = headers_(s);
  }
  d.ID = Utilities.getUuid();
  s.appendRow(h.map(k => (k in d ? d[k] : '')));
  SpreadsheetApp.flush();
  return { ok: true, id: d.ID, savedAt: new Date().toISOString() };
}

function update_(id, d) {
  const s = sheet_();
  const h = headers_(s);
  const r = rowOf_(s, id);
  const rng = s.getRange(r, 1, 1, h.length);
  const cur = rng.getValues()[0];
  rng.setValues([h.map((k, i) => (k === 'ID' ? id : (k in d ? d[k] : cur[i])))]);
  SpreadsheetApp.flush();
  return { ok: true, id, savedAt: new Date().toISOString() };
}

function delete_(id) {
  const s = sheet_();
  s.deleteRow(rowOf_(s, id));
  SpreadsheetApp.flush();
  return { ok: true, id, savedAt: new Date().toISOString() };
}

function ping_() {
  const ss = SpreadsheetApp.getActive();
  const s = sheet_();
  const h = headers_(s);
  return {
    ok: true,
    spreadsheetName: ss.getName(),
    sheetName: s.getName(),
    hasId: h.includes('ID'),
    rowCount: Math.max(0, s.getLastRow() - 1),
    syncedAt: new Date().toISOString(),
  };
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const action = e && e.parameter && e.parameter.action ? String(e.parameter.action) : 'list';
    if (action === 'ping') return json_(ping_());
    return json_(list_());
  } catch (err) {
    return json_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const b = JSON.parse(raw);
    if (b.action === 'ping') return json_(ping_());
    if (b.action === 'list') return json_(list_());
    if (b.action === 'create') return json_(create_(b.data || {}));
    if (b.action === 'update') return json_(update_(b.id, b.data || {}));
    if (b.action === 'delete') return json_(delete_(b.id));
    return json_({ ok: false, error: 'Aksi tidak dikenal' });
  } catch (err) {
    return json_({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Jalankan SEKALI (setelah setup): menyeragamkan ejaan agama di Sheet
 * dan memasang dropdown 6 agama + validasi Kepala Keluarga (0/1).
 */
const AGAMA = ['Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];
function rapikanAgama() {
  const s = sheet_();
  const h = headers_(s);
  const n = s.getLastRow() - 1;
  if (n < 1) return;

  const col = h.indexOf('AGAMA') + 1;
  if (col > 0) {
    const map = v => {
      const t = String(v).toLowerCase().replace(/h/g, '');
      if (t.includes('katolik')) return 'Katolik';
      if (t.includes('protestan') || t.includes('kristen')) return 'Kristen Protestan';
      if (t.includes('islam')) return 'Islam';
      if (t.includes('indu')) return 'Hindu';
      if (t.includes('bud')) return 'Buddha';
      if (t.includes('konguc')) return 'Konghucu';
      return v;
    };
    const rng = s.getRange(2, col, n, 1);
    rng.setValues(rng.getValues().map(([v]) => [v ? map(v) : '']));
    rng.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(AGAMA, true).build());
  }

  ['KEPALA KELUARGA LAKI-LAKI', 'KEPALA KELUARGA PEREMPUAN'].forEach(k => {
    const idx = h.indexOf(k) + 1;
    if (idx > 0) {
      s.getRange(2, idx, n, 1)
        .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['0', '1'], true).build());
    }
  });
}
