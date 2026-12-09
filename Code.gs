/**
 * API Data Penerima Manfaat — Google Apps Script
 * Deploy sebagai Web App (Execute as: Me, Who has access: Anyone)
 */
const SHEET_NAME = 'PENERIMA MANFAAT';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  if (!ss) throw new Error('Script harus dibuka dari Google Sheet (Extensions → Apps Script)');
  const sheets = ss.getSheets();
  // Cocokkan nama tanpa peduli huruf besar/kecil & spasi; jika tidak ada, pakai sheet pertama
  const s = sheets.find(x => x.getName().trim().toUpperCase() === SHEET_NAME) || sheets[0];
  return s;
}

/** Jalankan SEKALI dari editor: menambah kolom ID unik di kolom A */
function setup() {
  const s = sheet_();
  if (s.getRange(1, 1).getValue() === 'ID') return;
  s.insertColumnBefore(1);
  s.getRange(1, 1).setValue('ID').setFontWeight('bold');
  const n = s.getLastRow() - 1;
  if (n > 0) s.getRange(2, 1, n, 1).setValues(Array.from({ length: n }, () => [Utilities.getUuid()]));
}

function headers_(s) { return s.getRange(1, 1, 1, s.getLastColumn()).getValues()[0]; }

function rowOf_(s, id) {
  const n = s.getLastRow() - 1;
  if (n < 1) throw new Error('Data kosong');
  const i = s.getRange(2, 1, n, 1).getValues().flat().indexOf(id);
  if (i < 0) throw new Error('ID tidak ditemukan: ' + id);
  return i + 2;
}

function list_() {
  const v = sheet_().getDataRange().getValues();
  const h = v.shift();
  return { ok: true, headers: h, rows: v.filter(r => r[0]).map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))) };
}

function create_(d) {
  const s = sheet_();
  d.ID = Utilities.getUuid();
  s.appendRow(headers_(s).map(k => d[k] ?? ''));
  return { ok: true, id: d.ID };
}

function update_(id, d) {
  const s = sheet_(), h = headers_(s), r = rowOf_(s, id);
  const rng = s.getRange(r, 1, 1, h.length), cur = rng.getValues()[0];
  rng.setValues([h.map((k, i) => (k === 'ID' ? id : (k in d ? d[k] : cur[i])))]);
  return { ok: true, id };
}

function delete_(id) {
  const s = sheet_();
  s.deleteRow(rowOf_(s, id));
  return { ok: true, id };
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try { return json_(list_()); } catch (e) { return json_({ ok: false, error: e.message }); }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const b = JSON.parse(e.postData.contents || '{}');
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
  const s = sheet_(), h = headers_(s), n = s.getLastRow() - 1;
  const col = h.indexOf('AGAMA') + 1;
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
  ['KEPALA KELUARGA LAKI-LAKI', 'KEPALA KELUARGA PEREMPUAN'].forEach(k => {
    s.getRange(2, h.indexOf(k) + 1, n, 1)
      .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['0', '1'], true).build());
  });
}
