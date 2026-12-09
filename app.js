/* =========================================================
   Logika & Visual Data macOS — Seroja 2021 Kabupaten Malaka
   ========================================================= */

const STORAGE_KEYS = {
  api: 'seroja_api_url',
  demo: 'seroja_demo_rows_v2',
  theme: 'seroja_theme',
  sidebar: 'seroja_sidebar_open',
};

const SELECT = {
  'AGAMA': () => AGAMA,
  'KEPALA KELUARGA': () => JK,
};

// Sampel representatif sesuai struktur PENERIMA MANFAAT (Railor Tahak, Lawalu, Fahiluka)
const DEMO_SEED = [
  { ID: 'demo-1', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Tualaran', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Katolik', USIA: 67, 'JUMLAH KK': 1, 'JUMLAH JIWA': 4, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 2, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 0, 'DEWASA (19-59 THN)': 2, 'LANSIA (>60 THN)': 2, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 1, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-2', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Tualaran', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Katolik', USIA: 48, 'JUMLAH KK': 1, 'JUMLAH JIWA': 9, 'JUMLAH LAKI-LAKI': 5, 'JUMLAH PEREMPUAN': 4, 'BALITA (0-5 THN)': 1, 'ANAK (6-18 THN)': 4, 'DEWASA (19-59 THN)': 4, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 1, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 1, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-3', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Tuiknor', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Katolik', USIA: 53, 'JUMLAH KK': 1, 'JUMLAH JIWA': 4, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 2, 'BALITA (0-5 THN)': 1, 'ANAK (6-18 THN)': 1, 'DEWASA (19-59 THN)': 2, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 1, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 1 },
  { ID: 'demo-4', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Nuau', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Kristen Protestan', USIA: 57, 'JUMLAH KK': 1, 'JUMLAH JIWA': 6, 'JUMLAH LAKI-LAKI': 3, 'JUMLAH PEREMPUAN': 3, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 2, 'DEWASA (19-59 THN)': 4, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-5', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Debunaruk', 'KEPALA KELUARGA LAKI-LAKI': 0, 'KEPALA KELUARGA PEREMPUAN': 1, PEKERJAAN: 'IRT', AGAMA: 'Katolik', USIA: 57, 'JUMLAH KK': 1, 'JUMLAH JIWA': 4, 'JUMLAH LAKI-LAKI': 1, 'JUMLAH PEREMPUAN': 3, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 1, 'DEWASA (19-59 THN)': 3, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 1, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-6', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Tasiulun', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Swasta', AGAMA: 'Islam', USIA: 38, 'JUMLAH KK': 1, 'JUMLAH JIWA': 5, 'JUMLAH LAKI-LAKI': 4, 'JUMLAH PEREMPUAN': 1, 'BALITA (0-5 THN)': 1, 'ANAK (6-18 THN)': 2, 'DEWASA (19-59 THN)': 2, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 1, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-7', 'NAMA DESA': 'Railor Tahak', DUSUN: 'Tasibalu', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Guru Honor', AGAMA: 'Katolik', USIA: 39, 'JUMLAH KK': 1, 'JUMLAH JIWA': 3, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 1, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 1, 'DEWASA (19-59 THN)': 2, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 1 },
  { ID: 'demo-8', 'NAMA DESA': 'Lawalu', DUSUN: 'Naekasak', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Aparat Desa', AGAMA: 'Katolik', USIA: 62, 'JUMLAH KK': 1, 'JUMLAH JIWA': 5, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 3, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 0, 'DEWASA (19-59 THN)': 4, 'LANSIA (>60 THN)': 1, 'IBU MENYUSUI': 1, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-9', 'NAMA DESA': 'Lawalu', DUSUN: 'Wedare', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Katolik', USIA: 58, 'JUMLAH KK': 1, 'JUMLAH JIWA': 9, 'JUMLAH LAKI-LAKI': 5, 'JUMLAH PEREMPUAN': 4, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 2, 'DEWASA (19-59 THN)': 7, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 1, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 1, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-10', 'NAMA DESA': 'Lawalu', DUSUN: 'Nataraen', 'KEPALA KELUARGA LAKI-LAKI': 0, 'KEPALA KELUARGA PEREMPUAN': 1, PEKERJAAN: 'IRT', AGAMA: 'Katolik', USIA: 61, 'JUMLAH KK': 1, 'JUMLAH JIWA': 5, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 3, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 1, 'DEWASA (19-59 THN)': 3, 'LANSIA (>60 THN)': 1, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 1 },
  { ID: 'demo-11', 'NAMA DESA': 'Lawalu', DUSUN: 'Fahiluka', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Kristen Protestan', USIA: 55, 'JUMLAH KK': 1, 'JUMLAH JIWA': 3, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 1, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 0, 'DEWASA (19-59 THN)': 3, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-12', 'NAMA DESA': 'Lawalu', DUSUN: 'Umatasi', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Katolik', USIA: 40, 'JUMLAH KK': 1, 'JUMLAH JIWA': 9, 'JUMLAH LAKI-LAKI': 5, 'JUMLAH PEREMPUAN': 4, 'BALITA (0-5 THN)': 3, 'ANAK (6-18 THN)': 3, 'DEWASA (19-59 THN)': 3, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-13', 'NAMA DESA': 'Lawalu', DUSUN: 'Loosina', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Pensiunan', AGAMA: 'Katolik', USIA: 65, 'JUMLAH KK': 1, 'JUMLAH JIWA': 8, 'JUMLAH LAKI-LAKI': 2, 'JUMLAH PEREMPUAN': 6, 'BALITA (0-5 THN)': 1, 'ANAK (6-18 THN)': 3, 'DEWASA (19-59 THN)': 3, 'LANSIA (>60 THN)': 1, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-14', 'NAMA DESA': 'Fahiluka', DUSUN: 'Lawalu', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: '', USIA: 51, 'JUMLAH KK': 1, 'JUMLAH JIWA': 7, 'JUMLAH LAKI-LAKI': 6, 'JUMLAH PEREMPUAN': 1, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 3, 'DEWASA (19-59 THN)': 4, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-15', 'NAMA DESA': 'Fahiluka', DUSUN: 'Bolan B', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Nelayan', AGAMA: 'Katolik', USIA: 47, 'JUMLAH KK': 1, 'JUMLAH JIWA': 9, 'JUMLAH LAKI-LAKI': 3, 'JUMLAH PEREMPUAN': 6, 'BALITA (0-5 THN)': 2, 'ANAK (6-18 THN)': 3, 'DEWASA (19-59 THN)': 4, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 1, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-16', 'NAMA DESA': 'Fahiluka', DUSUN: 'Bolan A', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Petani', AGAMA: 'Katolik', USIA: '', 'JUMLAH KK': 1, 'JUMLAH JIWA': 5, 'JUMLAH LAKI-LAKI': 0, 'JUMLAH PEREMPUAN': 0, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 0, 'DEWASA (19-59 THN)': 0, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-17', 'NAMA DESA': 'Fahiluka', DUSUN: 'Pelita Lalor', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Sopir', AGAMA: 'Katolik', USIA: 35, 'JUMLAH KK': 1, 'JUMLAH JIWA': 4, 'JUMLAH LAKI-LAKI': 3, 'JUMLAH PEREMPUAN': 1, 'BALITA (0-5 THN)': 1, 'ANAK (6-18 THN)': 1, 'DEWASA (19-59 THN)': 2, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 1, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 0 },
  { ID: 'demo-18', 'NAMA DESA': 'Fahiluka', DUSUN: 'Manekin', 'KEPALA KELUARGA LAKI-LAKI': 1, 'KEPALA KELUARGA PEREMPUAN': 0, PEKERJAAN: 'Ojek', AGAMA: 'Katolik', USIA: 58, 'JUMLAH KK': 1, 'JUMLAH JIWA': 7, 'JUMLAH LAKI-LAKI': 4, 'JUMLAH PEREMPUAN': 3, 'BALITA (0-5 THN)': 0, 'ANAK (6-18 THN)': 1, 'DEWASA (19-59 THN)': 6, 'LANSIA (>60 THN)': 0, 'IBU MENYUSUI': 0, 'IBU HAMIL': 0, 'DISABILITAS FISIK': 0, 'DISABILITAS SENSORIK': 0, 'DISABILITAS MENTAL': 0, 'PAKET PERTANIAN': 0, 'PAKET PETERNAKAN': 0, 'PAKET PRIKANAN': 0, 'YANG BELUM MENERIMA PAKET BANTUAN': 1 },
];

const CHIPS = [
  { id: 'all', label: 'Semua' },
  { id: 'pertanian', label: 'Pertanian' },
  { id: 'peternakan', label: 'Peternakan' },
  { id: 'perikanan', label: 'Perikanan' },
  { id: 'unserved', label: 'Belum Terima' },
  { id: 'disabilitas', label: 'Disabilitas' },
  { id: 'rentan', label: 'Ibu / Lansia' },
  { id: 'incomplete', label: 'Data Belum Lengkap' },
];

const COLORS = {
  pertanian: 'var(--green-vivid)',
  peternakan: 'var(--orange-vivid)',
  perikanan: 'var(--blue)',
  unserved: 'var(--red)',
  purple: 'var(--purple)',
  teal: 'var(--teal)',
};

const state = {
  rows: [],
  view: 'visual', // 'visual' | 'map' | 'table' | 'matrix'
  desa: '',
  dusun: '',
  chip: 'all',
  agama: '',
  page: 1,
  sortKey: '',
  sortDir: 'asc',
  editId: null,
  isDemo: false,
  hasIdCol: true,
  sheetLabel: '',
  sidebarOpen: true,
};

const $ = id => document.getElementById(id);
const n = v => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const cleaned = String(v ?? '').replace('*', '').trim();
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
};
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const isTextField = k => Boolean((typeof TEXT !== 'undefined' && TEXT[k]) || SELECT[k]);

function labelOf(k) {
  if (typeof FIELD_LABELS !== 'undefined' && FIELD_LABELS[k]) return FIELD_LABELS[k];
  return k.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

function normAgama(v) {
  const t = String(v || '').toLowerCase().replace(/h/g, '').trim();
  if (!t) return '';
  if (t.includes('katolik')) return 'Katolik';
  if (t.includes('protestan') || t.includes('kristen')) return 'Kristen Protestan';
  if (t.includes('islam')) return 'Islam';
  if (t.includes('indu')) return 'Hindu';
  if (t.includes('bud')) return 'Buddha';
  if (t.includes('konguc')) return 'Konghucu';
  return String(v).trim();
}

const kk = r => (n(r['KEPALA KELUARGA LAKI-LAKI']) ? 'Laki-laki' : n(r['KEPALA KELUARGA PEREMPUAN']) ? 'Perempuan' : '');
const totalPaket = r => n(r['PAKET PERTANIAN']) + n(r['PAKET PETERNAKAN']) + n(r['PAKET PRIKANAN']);
const totalDisabilitas = r => n(r['DISABILITAS FISIK']) + n(r['DISABILITAS SENSORIK']) + n(r['DISABILITAS MENTAL']);
const isRentan = r => n(r['LANSIA (>60 THN)']) + n(r['IBU HAMIL']) + n(r['IBU MENYUSUI']) > 0;
const isIncomplete = r => {
  const jiwa = n(r['JUMLAH JIWA']);
  const lp = n(r['JUMLAH LAKI-LAKI']) + n(r['JUMLAH PEREMPUAN']);
  return !r.AGAMA || String(r.USIA ?? '').trim() === '' || (jiwa > 0 && lp === 0);
};

let toastTimer;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function getActiveApiUrl() {
  const saved = localStorage.getItem(STORAGE_KEYS.api);
  if (saved === '__DEMO__') return '';
  const candidate = (saved || API_URL || '').trim();
  if (!candidate || candidate === 'PASTE_URL_WEB_APP_APPS_SCRIPT_DI_SINI') return '';
  if (!/^https?:\/\//i.test(candidate)) return '';
  return candidate;
}

function getDemoRows() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.demo);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  const seeded = DEMO_SEED.map(r => ({ ...r }));
  localStorage.setItem(STORAGE_KEYS.demo, JSON.stringify(seeded));
  return seeded;
}

function saveDemoRows(rows) {
  localStorage.setItem(STORAGE_KEYS.demo, JSON.stringify(rows));
}

async function api(body) {
  const url = getActiveApiUrl();
  if (!url) {
    state.isDemo = true;
    state.hasIdCol = true;
    const demoRows = getDemoRows();
    if (!body) return { ok: true, headers: ['ID'], rows: demoRows };
    if (body.action === 'create') {
      const id = 'demo-' + Date.now();
      saveDemoRows([{ ...body.data, ID: id }, ...demoRows]);
      return { ok: true, id };
    }
    if (body.action === 'update') {
      saveDemoRows(demoRows.map(r => (r.ID === body.id ? { ...r, ...body.data, ID: body.id } : r)));
      return { ok: true, id: body.id };
    }
    if (body.action === 'delete') {
      saveDemoRows(demoRows.filter(r => r.ID !== body.id));
      return { ok: true, id: body.id };
    }
    throw new Error('Aksi demo tidak dikenal');
  }

  state.isDemo = false;
  const res = body
    ? await fetch(url, { method: 'POST', body: JSON.stringify(body) })
    : await fetch(url);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || 'Terjadi kesalahan pada server');
  return json;
}

function updateConnectionBadge(errorMsg) {
  const dot = $('statusDot');
  const text = $('modeText');
  const desc = $('modeDesc');
  const resetBtn = $('resetDemo');

  if (errorMsg) {
    dot.classList.remove('live');
    text.textContent = 'Koneksi Gagal';
    desc.textContent = errorMsg;
    resetBtn.hidden = true;
    return;
  }

  if (state.isDemo) {
    dot.classList.remove('live');
    text.textContent = 'Mode Demo (18 Sampel)';
    desc.textContent = 'Tempel URL Web App (/exec) agar data tersimpan otomatis ke Google Sheets.';
    resetBtn.hidden = false;
  } else {
    dot.classList.add('live');
    text.textContent = 'Google Sheets Aktif';
    const sheetInfo = state.sheetLabel ? ` (${state.sheetLabel})` : '';
    desc.textContent = state.hasIdCol
      ? `${state.rows.length.toLocaleString('id-ID')} baris tersinkron${sheetInfo}.`
      : 'Terhubung (jalankan setup() di Apps Script agar kolom ID tersedia untuk edit).';
    resetBtn.hidden = true;
  }
}

async function load() {
  const refreshBtn = $('refreshBtn');
  refreshBtn.classList.add('spinning');
  refreshBtn.disabled = true;
  try {
    const res = await api();
    state.hasIdCol = !res.headers || res.headers.includes('ID');
    state.sheetLabel = res.sheetName || '';
    state.rows = (res.rows || []).map((r, i) => ({
      ...r,
      ID: r.ID || `row-${i + 2}`,
      'NAMA DESA': String(r['NAMA DESA'] || '').trim(),
      DUSUN: String(r.DUSUN || '').trim(),
      PEKERJAAN: String(r.PEKERJAAN || '').trim(),
      AGAMA: normAgama(r.AGAMA),
    }));
    updateConnectionBadge('');
    fillLists();
    render();
  } catch (e) {
    updateConnectionBadge('Periksa URL Web App dan akses Anyone.');
    setView('table');
    $('list').innerHTML = `
      <div class="empty">
        <strong>Data gagal dimuat</strong>
        <p>${esc(e.message)}</p>
        <button type="button" class="mac-btn primary" id="switchDemoFallback">Gunakan Mode Demo Lokal</button>
      </div>`;
  } finally {
    refreshBtn.classList.remove('spinning');
    refreshBtn.disabled = false;
  }
}

const uniq = (k, source = state.rows) =>
  [...new Set(source.map(r => r[k]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), 'id'));

function fillLists() {
  const desaList = [...new Set([...(typeof DESA_SUGGESTIONS !== 'undefined' ? DESA_SUGGESTIONS : []), ...uniq('NAMA DESA')])].sort((a, b) => a.localeCompare(b, 'id'));
  $('dl-desa').innerHTML = desaList.map(v => `<option value="${esc(v)}">`).join('');
  $('dl-dusun').innerHTML = uniq('DUSUN').map(v => `<option value="${esc(v)}">`).join('');
  $('dl-kerja').innerHTML = uniq('PEKERJAAN').map(v => `<option value="${esc(v)}">`).join('');

  const scopedRows = state.desa ? state.rows.filter(r => r['NAMA DESA'] === state.desa) : state.rows;
  const dusunOpts = uniq('DUSUN', scopedRows);
  if (state.dusun && !dusunOpts.includes(state.dusun)) state.dusun = '';
  $('dusunFilter').innerHTML = '<option value="">Semua Dusun</option>' + dusunOpts.map(d => `<option value="${esc(d)}" ${d === state.dusun ? 'selected' : ''}>${esc(d)}</option>`).join('');

  const agamaOpts = [...new Set([...AGAMA, ...uniq('AGAMA')])];
  $('agamaFilter').innerHTML = '<option value="">Semua Agama</option>'
    + agamaOpts.map(a => `<option value="${esc(a)}" ${a === state.agama ? 'selected' : ''}>${esc(a)}</option>`).join('')
    + `<option value="__EMPTY__" ${state.agama === '__EMPTY__' ? 'selected' : ''}>Belum Tercatat</option>`;
}

function getFilteredRows() {
  const query = $('q').value.trim().toLowerCase();
  const filtered = state.rows.filter(r => {
    if (state.desa && r['NAMA DESA'] !== state.desa) return false;
    if (state.dusun && r.DUSUN !== state.dusun) return false;
    if (state.agama === '__EMPTY__' && r.AGAMA) return false;
    if (state.agama && state.agama !== '__EMPTY__' && r.AGAMA !== state.agama) return false;

    if (state.chip === 'pertanian' && n(r['PAKET PERTANIAN']) === 0) return false;
    if (state.chip === 'peternakan' && n(r['PAKET PETERNAKAN']) === 0) return false;
    if (state.chip === 'perikanan' && n(r['PAKET PRIKANAN']) === 0) return false;
    if (state.chip === 'unserved' && n(r['YANG BELUM MENERIMA PAKET BANTUAN']) === 0 && totalPaket(r) > 0) return false;
    if (state.chip === 'disabilitas' && totalDisabilitas(r) === 0) return false;
    if (state.chip === 'rentan' && !isRentan(r)) return false;
    if (state.chip === 'incomplete' && !isIncomplete(r)) return false;

    if (query) {
      const hay = Object.values(r).join(' ').toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (state.sortKey) {
    const k = state.sortKey;
    const dir = state.sortDir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
      const av = k === 'KEPALA KELUARGA' ? kk(a) : a[k];
      const bv = k === 'KEPALA KELUARGA' ? kk(b) : b[k];
      if (!isTextField(k) && k !== 'KEPALA KELUARGA') return (n(av) - n(bv)) * dir;
      return String(av || '').localeCompare(String(bv || ''), 'id') * dir;
    });
  }
  return filtered;
}

function setView(view) {
  state.view = view;
  document.querySelectorAll('#viewTabs .seg-btn').forEach(btn => {
    const active = btn.dataset.view === view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('#railNav .rail-btn[data-rail-view]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.railView === view);
  });
  $('view-visual').hidden = view !== 'visual';
  $('view-map').hidden = view !== 'map';
  $('view-table').hidden = view !== 'table';
  $('view-matrix').hidden = view !== 'matrix';
  if (view === 'map') {
    renderMap();
    setTimeout(() => window.dispatchEvent(new Event('resize')), 80);
  }
}

function renderMap(attempt = 0) {
  const container = $('petaMalakaRoot');
  if (!container) return;
  if (typeof window.renderPetaMalaka !== 'function') {
    if (attempt < 20) {
      setTimeout(() => renderMap(attempt + 1), 150);
    } else {
      container.innerHTML = '<div class="empty"><strong>Peta JSX belum siap</strong><p>Pastikan koneksi internet aktif untuk memuat Leaflet &amp; React.</p></div>';
    }
    return;
  }
  window.renderPetaMalaka(container, {
    rows: state.rows,
    selectedDesa: state.desa,
    theme: document.documentElement.dataset.theme || 'light',
    isDemo: state.isDemo,
    onSelectDesa: desa => {
      state.desa = desa;
      state.dusun = '';
      state.page = 1;
      fillLists();
      render();
    },
    onOpenTable: desa => {
      state.desa = desa;
      state.dusun = '';
      state.page = 1;
      fillLists();
      setView('table');
      render();
    },
    onOpenVisual: desa => {
      state.desa = desa;
      state.dusun = '';
      state.page = 1;
      fillLists();
      setView('visual');
      render();
    },
  });
}

function desaInitials(name) {
  if (!name) return 'ALL';
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(name).slice(0, 2).toUpperCase();
}

function renderSidebar() {
  const villages = ['', ...uniq('NAMA DESA')];
  $('nav').innerHTML = villages.map(d => {
    const count = d ? state.rows.filter(r => r['NAMA DESA'] === d).length : state.rows.length;
    const label = d || 'Semua Desa';
    return `<button type="button" class="nav ${d === state.desa ? 'on' : ''}" data-d="${esc(d)}" title="${esc(label)} (${count.toLocaleString('id-ID')} KK)"><span class="nav-short">${esc(desaInitials(d))}</span><span class="nav-label">${esc(label)}</span><small>${count.toLocaleString('id-ID')}</small></button>`;
  }).join('');

  if (state.desa) {
    const desaRows = state.rows.filter(r => r['NAMA DESA'] === state.desa);
    const dusuns = ['', ...uniq('DUSUN', desaRows)];
    $('dusunGroup').hidden = false;
    $('dusunDesaName').textContent = state.desa;
    $('dusunNav').innerHTML = dusuns.map(du => {
      const c = du ? desaRows.filter(r => r.DUSUN === du).length : desaRows.length;
      return `<button type="button" class="nav ${du === state.dusun ? 'on' : ''}" data-du="${esc(du)}"><span class="nav-label">${esc(du || 'Semua Dusun')}</span><small>${c}</small></button>`;
    }).join('');
  } else {
    $('dusunGroup').hidden = true;
  }
}

function renderStats(filtered) {
  const sum = k => filtered.reduce((a, r) => a + n(r[k]), 0);
  const totalKK = sum('JUMLAH KK') || filtered.length;
  const totalJiwa = sum('JUMLAH JIWA');
  const laki = sum('JUMLAH LAKI-LAKI');
  const pr = sum('JUMLAH PEREMPUAN');
  const kkL = sum('KEPALA KELUARGA LAKI-LAKI');
  const kkP = sum('KEPALA KELUARGA PEREMPUAN');
  const pktTani = sum('PAKET PERTANIAN');
  const pktTernak = sum('PAKET PETERNAKAN');
  const pktIkan = sum('PAKET PRIKANAN');
  const totalPkt = pktTani + pktTernak + pktIkan;
  const belum = sum('YANG BELUM MENERIMA PAKET BANTUAN');
  const servedRows = filtered.filter(r => totalPaket(r) > 0).length;
  const covPct = filtered.length ? Math.round((servedRows / filtered.length) * 100) : 0;
  const rentan = sum('BALITA (0-5 THN)') + sum('LANSIA (>60 THN)') + sum('IBU HAMIL') + sum('IBU MENYUSUI');
  const dis = sum('DISABILITAS FISIK') + sum('DISABILITAS SENSORIK') + sum('DISABILITAS MENTAL');

  const kkLP = Math.max(1, kkL + kkP);
  const jiwaLP = Math.max(1, laki + pr);

  $('stats').innerHTML = `
    <div class="kpi-card">
      <div class="kpi-top"><span>Total Penerima (KK)</span><span class="kpi-dot" style="background:var(--blue)"></span></div>
      <div class="kpi-val">${totalKK.toLocaleString('id-ID')}</div>
      <div class="mini-bar"><span style="width:${(kkL / kkLP) * 100}%;background:var(--blue)"></span><span style="width:${(kkP / kkLP) * 100}%;background:var(--purple)"></span></div>
      <div class="kpi-sub"><span>KK L: ${kkL.toLocaleString('id-ID')}</span><span>KK P: ${kkP.toLocaleString('id-ID')}</span></div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span>Total Jiwa Terdampak</span><span class="kpi-dot" style="background:var(--teal)"></span></div>
      <div class="kpi-val">${totalJiwa.toLocaleString('id-ID')}</div>
      <div class="mini-bar"><span style="width:${(laki / jiwaLP) * 100}%;background:var(--teal)"></span><span style="width:${(pr / jiwaLP) * 100}%;background:var(--purple)"></span></div>
      <div class="kpi-sub"><span>L: ${laki.toLocaleString('id-ID')}</span><span>P: ${pr.toLocaleString('id-ID')}</span></div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span>Cakupan Bantuan</span><span class="kpi-dot" style="background:var(--green-vivid)"></span></div>
      <div class="kpi-val">${covPct}%</div>
      <div class="mini-bar"><span style="width:${covPct}%;background:var(--green-vivid)"></span><span style="width:${100 - covPct}%;background:var(--red)"></span></div>
      <div class="kpi-sub"><span>${totalPkt.toLocaleString('id-ID')} paket</span><span>${belum.toLocaleString('id-ID')} belum</span></div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span>Kelompok Rentan</span><span class="kpi-dot" style="background:var(--orange-vivid)"></span></div>
      <div class="kpi-val">${rentan.toLocaleString('id-ID')}</div>
      <div class="kpi-sub"><span>Balita: ${sum('BALITA (0-5 THN)')}</span><span>Lansia: ${sum('LANSIA (>60 THN)')}</span></div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span>Disabilitas</span><span class="kpi-dot" style="background:var(--purple)"></span></div>
      <div class="kpi-val">${dis.toLocaleString('id-ID')}</div>
      <div class="kpi-sub"><span>F: ${sum('DISABILITAS FISIK')} • S: ${sum('DISABILITAS SENSORIK')}</span><span>M: ${sum('DISABILITAS MENTAL')}</span></div>
    </div>`;
}

function buildDonutSvg(segments, centerTop, centerBottom) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const r = 56;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const circles = segments.map(s => {
    const frac = s.value / total;
    const len = frac * circ;
    const el = `<circle class="donut-seg" cx="82" cy="82" r="${r}" fill="none" stroke="${s.color}" stroke-width="20" stroke-dasharray="${len} ${circ}" stroke-dashoffset="${-offset}" transform="rotate(-90 82 82)" data-chip="${esc(s.chip)}" data-tip="${esc(s.label)}: ${s.value.toLocaleString('id-ID')} (${Math.round(frac * 100)}%)"></circle>`;
    offset += len;
    return el;
  }).join('');

  return `
    <svg class="donut-svg" viewBox="0 0 164 164" role="img" aria-label="Grafik distribusi paket bantuan">
      <circle cx="82" cy="82" r="${r}" fill="none" stroke="var(--card-soft)" stroke-width="20"></circle>
      ${circles}
      <text x="82" y="78" text-anchor="middle" fill="var(--text)" font-size="20" font-weight="700">${esc(centerTop)}</text>
      <text x="82" y="96" text-anchor="middle" fill="var(--text-mute)" font-size="11" font-weight="600">${esc(centerBottom)}</text>
    </svg>`;
}

function renderVisuals(filtered) {
  renderStats(filtered);

  const incompleteCount = filtered.filter(isIncomplete).length;
  const qBanner = $('qualityBanner');
  if (incompleteCount > 0 && state.chip !== 'incomplete') {
    qBanner.hidden = false;
    qBanner.innerHTML = `
      <span>⚠️ Ditemukan <b>${incompleteCount.toLocaleString('id-ID')}</b> baris dengan usia, agama, atau rincian gender yang belum terisi lengkap.</span>
      <button type="button" class="mac-btn xs subtle" id="inspectIncomplete">Tinjau di Tabel</button>`;
  } else {
    qBanner.hidden = true;
  }

  const sum = k => filtered.reduce((a, r) => a + n(r[k]), 0);
  const segs = [
    { label: 'Paket Pertanian', value: sum('PAKET PERTANIAN'), color: COLORS.pertanian, chip: 'pertanian' },
    { label: 'Paket Peternakan', value: sum('PAKET PETERNAKAN'), color: COLORS.peternakan, chip: 'peternakan' },
    { label: 'Paket Perikanan', value: sum('PAKET PRIKANAN'), color: COLORS.perikanan, chip: 'perikanan' },
    { label: 'Belum Menerima', value: sum('YANG BELUM MENERIMA PAKET BANTUAN'), color: COLORS.unserved, chip: 'unserved' },
  ];
  const segTotal = segs.reduce((a, s) => a + s.value, 0);
  const covRate = segTotal ? Math.round(((segTotal - segs[3].value) / segTotal) * 100) : 0;

  // Group by Desa (or by Dusun if a Desa is selected)
  const groupKey = state.desa ? 'DUSUN' : 'NAMA DESA';
  const groupMap = new Map();
  filtered.forEach(r => {
    const key = r[groupKey] || 'Lainnya';
    if (!groupMap.has(key)) groupMap.set(key, { name: key, total: 0, tani: 0, ternak: 0, ikan: 0, belum: 0, jiwa: 0 });
    const g = groupMap.get(key);
    g.total += 1;
    g.jiwa += n(r['JUMLAH JIWA']);
    g.tani += n(r['PAKET PERTANIAN']);
    g.ternak += n(r['PAKET PETERNAKAN']);
    g.ikan += n(r['PAKET PRIKANAN']);
    g.belum += n(r['YANG BELUM MENERIMA PAKET BANTUAN']);
  });
  const groups = [...groupMap.values()].sort((a, b) => b.total - a.total);
  const maxGroup = Math.max(1, ...groups.map(g => g.total));

  // Age groups
  const ageData = [
    { label: 'Balita (0–5 thn)', val: sum('BALITA (0-5 THN)'), color: COLORS.teal },
    { label: 'Anak (6–18 thn)', val: sum('ANAK (6-18 THN)'), color: COLORS.blue },
    { label: 'Dewasa (19–59 thn)', val: sum('DEWASA (19-59 THN)'), color: COLORS.pertanian },
    { label: 'Lansia (>60 thn)', val: sum('LANSIA (>60 THN)'), color: COLORS.peternakan },
  ];
  const maxAge = Math.max(1, ...ageData.map(a => a.val));
  const totalAge = Math.max(1, ageData.reduce((a, x) => a + x.val, 0));

  // Pekerjaan top 6
  const jobCounts = new Map();
  filtered.forEach(r => {
    const job = r.PEKERJAAN || 'Tidak Tercatat';
    jobCounts.set(job, (jobCounts.get(job) || 0) + 1);
  });
  const topJobs = [...jobCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxJob = Math.max(1, ...topJobs.map(j => j[1]));

  // Agama counts
  const relCounts = new Map();
  filtered.forEach(r => {
    const ag = r.AGAMA || 'Belum Tercatat';
    relCounts.set(ag, (relCounts.get(ag) || 0) + 1);
  });
  const relList = [...relCounts.entries()].sort((a, b) => b[1] - a[1]);

  // Average age of KK
  const ages = filtered.map(r => n(r.USIA)).filter(v => v > 0);
  const avgAge = ages.length ? (ages.reduce((a, b) => a + b, 0) / ages.length).toFixed(1) : '—';

  $('chartsGrid').innerHTML = `
    <!-- Card 1: Donut Chart -->
    <article class="bento-card span-5">
      <div class="card-head">
        <div>
          <h3>Distribusi Paket Bantuan</h3>
          <p>Klik segmen untuk memfilter data penerima</p>
        </div>
        <button type="button" class="card-action" data-go="table">Buka Tabel</button>
      </div>
      <div class="donut-wrap">
        ${buildDonutSvg(segs, `${covRate}%`, 'Tercakup')}
        <div class="legend-list">
          ${segs.map(s => {
            const pct = segTotal ? Math.round((s.value / segTotal) * 100) : 0;
            return `<button type="button" class="legend-row" data-chip="${esc(s.chip)}">
              <span class="legend-left"><span class="swatch" style="background:${s.color}"></span>${esc(s.label)}</span>
              <span class="legend-right"><b>${s.value.toLocaleString('id-ID')}</b> (${pct}%)</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    </article>

    <!-- Card 2: Sebaran Desa / Dusun -->
    <article class="bento-card span-7">
      <div class="card-head">
        <div>
          <h3>Sebaran Bantuan per ${state.desa ? `Dusun (${esc(state.desa)})` : 'Desa'}</h3>
          <p>Klik baris untuk menelusuri ${state.desa ? 'dusun' : 'desa'} lebih detail</p>
        </div>
        <button type="button" class="card-action" data-go="matrix">Lihat Rekap</button>
      </div>
      <div class="bar-list">
        ${groups.map(g => {
          const sumSeg = Math.max(1, g.tani + g.ternak + g.ikan + g.belum);
          const scale = (g.total / maxGroup) * 100;
          const attr = state.desa ? `data-drill-dusun="${esc(g.name)}"` : `data-drill-desa="${esc(g.name)}"`;
          return `<div class="bar-item" ${attr} data-tip="${esc(g.name)}: ${g.total} KK • ${g.jiwa.toLocaleString('id-ID')} Jiwa (Tani ${g.tani}, Ternak ${g.ternak}, Ikan ${g.ikan}, Belum ${g.belum})">
            <div class="bar-meta">
              <strong>${esc(g.name)}</strong>
              <span>${g.total.toLocaleString('id-ID')} KK • ${g.jiwa.toLocaleString('id-ID')} jiwa</span>
            </div>
            <div class="stacked-track" style="width:${Math.max(8, scale)}%">
              <span class="stacked-seg" style="width:${(g.tani / sumSeg) * 100}%;background:${COLORS.pertanian}"></span>
              <span class="stacked-seg" style="width:${(g.ternak / sumSeg) * 100}%;background:${COLORS.peternakan}"></span>
              <span class="stacked-seg" style="width:${(g.ikan / sumSeg) * 100}%;background:${COLORS.perikanan}"></span>
              <span class="stacked-seg" style="width:${(g.belum / sumSeg) * 100}%;background:${COLORS.unserved}"></span>
            </div>
          </div>`;
        }).join('') || '<div class="empty">Tidak ada data untuk ditampilkan</div>'}
      </div>
      <div class="mini-legend">
        <span><i class="swatch" style="background:${COLORS.pertanian}"></i>Pertanian</span>
        <span><i class="swatch" style="background:${COLORS.peternakan}"></i>Peternakan</span>
        <span><i class="swatch" style="background:${COLORS.perikanan}"></i>Perikanan</span>
        <span><i class="swatch" style="background:${COLORS.unserved}"></i>Belum Terima</span>
      </div>
    </article>

    <!-- Card 3: Kelompok Usia & Demografi -->
    <article class="bento-card span-6">
      <div class="card-head">
        <div>
          <h3>Komposisi Usia &amp; Kelompok Rentan</h3>
          <p>Sebaran jiwa menurut kelompok umur dan kebutuhan khusus</p>
        </div>
      </div>
      <div class="age-grid">
        ${ageData.map(a => `
          <div class="age-row">
            <span class="age-label">${a.label}</span>
            <div class="age-track"><div class="age-fill" style="width:${(a.val / maxAge) * 100}%;background:${a.color}"></div></div>
            <span class="age-val">${a.val.toLocaleString('id-ID')} <small style="color:var(--text-mute);font-weight:500">(${Math.round((a.val / totalAge) * 100)}%)</small></span>
          </div>`).join('')}
      </div>
      <div class="vuln-tiles">
        <div class="vuln-tile"><b>${sum('IBU MENYUSUI').toLocaleString('id-ID')}</b><span>Ibu Menyusui</span></div>
        <div class="vuln-tile"><b>${sum('IBU HAMIL').toLocaleString('id-ID')}</b><span>Ibu Hamil</span></div>
        <div class="vuln-tile"><b>${avgAge} thn</b><span>Rata-rata Usia KK</span></div>
      </div>
    </article>

    <!-- Card 4: Pekerjaan & Agama -->
    <article class="bento-card span-6">
      <div class="card-head">
        <div>
          <h3>Mata Pencaharian &amp; Agama</h3>
          <p>Klik pekerjaan atau agama untuk memfilter daftar</p>
        </div>
      </div>
      <div class="age-grid">
        ${topJobs.map(([job, count]) => `
          <div class="age-row" style="cursor:pointer" data-search-job="${esc(job)}">
            <span class="age-label">${esc(job)}</span>
            <div class="age-track"><div class="age-fill" style="width:${(count / maxJob) * 100}%;background:var(--blue)"></div></div>
            <span class="age-val">${count.toLocaleString('id-ID')} KK</span>
          </div>`).join('')}
      </div>
      <div class="chip-strip">
        ${relList.map(([ag, c]) => `<button type="button" class="chip" data-pick-agama="${esc(ag === 'Belum Tercatat' ? '__EMPTY__' : ag)}">${esc(ag)}: <b>${c.toLocaleString('id-ID')}</b></button>`).join('')}
      </div>
    </article>`;
}

function renderCell(row, col) {
  if (col === 'KEPALA KELUARGA') return esc(kk(row) || '—');
  if (col.startsWith('PAKET')) {
    const count = n(row[col]);
    const shortName = labelOf(col).replace('Paket ', '');
    return count > 0
      ? `<span class="pill green">✓ ${esc(shortName)}${count > 1 ? ` (${count})` : ''}</span>`
      : '<span class="pill mute">—</span>';
  }
  if (col === 'DUSUN') {
    const flags = [];
    if (totalDisabilitas(row) > 0) flags.push('<span class="pill orange">Disabilitas</span>');
    if (n(row['YANG BELUM MENERIMA PAKET BANTUAN']) > 0 && totalPaket(row) === 0) flags.push('<span class="pill red">Belum</span>');
    return `<b>${esc(row[col] || '—')}</b> ${flags.join(' ')}`;
  }
  if (col === 'AGAMA') return row.AGAMA ? esc(row.AGAMA) : '<span class="pill mute">Belum tercatat</span>';
  return esc(row[col] === '' || row[col] == null ? '—' : row[col]);
}

function renderTable(filtered) {
  const pageSize = typeof PAGE_SIZE !== 'undefined' ? PAGE_SIZE : 25;
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (state.page > totalPages) state.page = totalPages;

  if (!total) {
    $('pagination').hidden = true;
    $('list').innerHTML = `
      <div class="empty">
        <strong>Tidak ada data yang cocok</strong>
        <p>Ubah pencarian atau filter di atas, atau tambahkan data penerima baru.</p>
        <button type="button" class="mac-btn subtle" id="resetFiltersBtn">Reset Semua Filter</button>
      </div>`;
    return;
  }

  const start = (state.page - 1) * pageSize;
  const shown = filtered.slice(start, start + pageSize);

  const headCols = COLS.map(c => {
    const isNum = !isTextField(c) && c !== 'KEPALA KELUARGA' && !c.startsWith('PAKET');
    const ind = state.sortKey === c ? (state.sortDir === 'asc' ? '▲' : '▼') : '⇅';
    return `<th class="sortable ${isNum ? 'num' : ''}" data-sort="${esc(c)}">${esc(labelOf(c))}<span class="sort-ind">${ind}</span></th>`;
  }).join('');

  const bodyRows = shown.map((r, idx) => {
    const cells = COLS.map(c => {
      const isNum = !isTextField(c) && c !== 'KEPALA KELUARGA' && !c.startsWith('PAKET');
      return `<td class="${isNum ? 'num' : ''}">${renderCell(r, c)}</td>`;
    }).join('');
    return `<tr class="r" data-id="${esc(r.ID)}"><td class="num" data-col="row-num">${start + idx + 1}</td>${cells}<td data-col="actions"><button type="button" class="mac-btn xs subtle">Ubah</button></td></tr>`;
  }).join('');

  $('list').innerHTML = `
    <table>
      <thead><tr><th class="num">#</th>${headCols}<th>Aksi</th></tr></thead>
      <tbody>${bodyRows}</tbody>
    </table>`;

  const pagEl = $('pagination');
  pagEl.hidden = false;
  pagEl.innerHTML = `
    <span>Menampilkan <b>${start + 1}–${Math.min(start + pageSize, total)}</b> dari <b>${total.toLocaleString('id-ID')}</b> data</span>
    <div class="page-controls">
      <button type="button" class="mac-btn sm subtle" id="prevPage" ${state.page <= 1 ? 'disabled' : ''}>← Sebelumnya</button>
      <span>Hal ${state.page} / ${totalPages}</span>
      <button type="button" class="mac-btn sm subtle" id="nextPage" ${state.page >= totalPages ? 'disabled' : ''}>Berikutnya →</button>
    </div>`;
}

function renderMatrix(filtered) {
  if (!filtered.length) {
    $('matrixList').innerHTML = '<div class="empty"><strong>Belum ada data untuk direkap</strong></div>';
    return;
  }

  const map = new Map();
  filtered.forEach(r => {
    const key = `${r['NAMA DESA'] || '-'}|||${r.DUSUN || '-'}`;
    if (!map.has(key)) {
      map.set(key, {
        desa: r['NAMA DESA'] || '-', dusun: r.DUSUN || '-',
        kk: 0, jiwa: 0, laki: 0, pr: 0, balita: 0, lansia: 0, dis: 0,
        tani: 0, ternak: 0, ikan: 0, belum: 0, served: 0,
      });
    }
    const m = map.get(key);
    m.kk += 1;
    m.jiwa += n(r['JUMLAH JIWA']);
    m.laki += n(r['JUMLAH LAKI-LAKI']);
    m.pr += n(r['JUMLAH PEREMPUAN']);
    m.balita += n(r['BALITA (0-5 THN)']);
    m.lansia += n(r['LANSIA (>60 THN)']);
    m.dis += totalDisabilitas(r);
    m.tani += n(r['PAKET PERTANIAN']);
    m.ternak += n(r['PAKET PETERNAKAN']);
    m.ikan += n(r['PAKET PRIKANAN']);
    m.belum += n(r['YANG BELUM MENERIMA PAKET BANTUAN']);
    if (totalPaket(r) > 0) m.served += 1;
  });

  const rows = [...map.values()].sort((a, b) => a.desa.localeCompare(b.desa, 'id') || b.kk - a.kk);
  const tot = rows.reduce((a, m) => {
    Object.keys(a).forEach(k => { a[k] += m[k]; });
    return a;
  }, { kk: 0, jiwa: 0, laki: 0, pr: 0, balita: 0, lansia: 0, dis: 0, tani: 0, ternak: 0, ikan: 0, belum: 0, served: 0 });

  const pctBadge = (s, k) => {
    const p = k ? Math.round((s / k) * 100) : 0;
    const cls = p >= 85 ? 'green' : p >= 60 ? 'orange' : 'red';
    return `<span class="pill ${cls}">${p}%</span>`;
  };

  $('matrixList').innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Desa</th><th>Dusun</th>
          <th class="num">KK</th><th class="num">Jiwa</th><th class="num">L / P</th>
          <th class="num">Balita</th><th class="num">Lansia</th><th class="num">Disabilitas</th>
          <th class="num">Pertanian</th><th class="num">Peternakan</th><th class="num">Perikanan</th><th class="num">Belum</th>
          <th class="num">Cakupan</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(m => `
          <tr class="r" data-matrix-desa="${esc(m.desa)}" data-matrix-dusun="${esc(m.dusun)}">
            <td>${esc(m.desa)}</td>
            <td><b>${esc(m.dusun)}</b></td>
            <td class="num">${m.kk.toLocaleString('id-ID')}</td>
            <td class="num">${m.jiwa.toLocaleString('id-ID')}</td>
            <td class="num">${m.laki} / ${m.pr}</td>
            <td class="num">${m.balita}</td>
            <td class="num">${m.lansia}</td>
            <td class="num">${m.dis}</td>
            <td class="num">${m.tani}</td>
            <td class="num">${m.ternak}</td>
            <td class="num">${m.ikan}</td>
            <td class="num">${m.belum}</td>
            <td class="num">${pctBadge(m.served, m.kk)}</td>
          </tr>`).join('')}
        <tr class="total-row">
          <td colspan="2">TOTAL (${rows.length} dusun)</td>
          <td class="num">${tot.kk.toLocaleString('id-ID')}</td>
          <td class="num">${tot.jiwa.toLocaleString('id-ID')}</td>
          <td class="num">${tot.laki.toLocaleString('id-ID')} / ${tot.pr.toLocaleString('id-ID')}</td>
          <td class="num">${tot.balita.toLocaleString('id-ID')}</td>
          <td class="num">${tot.lansia.toLocaleString('id-ID')}</td>
          <td class="num">${tot.dis.toLocaleString('id-ID')}</td>
          <td class="num">${tot.tani.toLocaleString('id-ID')}</td>
          <td class="num">${tot.ternak.toLocaleString('id-ID')}</td>
          <td class="num">${tot.ikan.toLocaleString('id-ID')}</td>
          <td class="num">${tot.belum.toLocaleString('id-ID')}</td>
          <td class="num">${pctBadge(tot.served, tot.kk)}</td>
        </tr>
      </tbody>
    </table>`;
}

function render() {
  renderSidebar();
  $('chips').innerHTML = CHIPS.map(c => `<button type="button" class="chip ${c.id === state.chip ? 'on' : ''}" data-chip="${c.id}">${c.label}</button>`).join('');

  const scopeLabel = state.desa ? (state.dusun ? `${state.desa} • ${state.dusun}` : state.desa) : 'Semua Desa';
  $('title').textContent = scopeLabel;
  $('clearSearch').hidden = !$('q').value;

  const filtered = getFilteredRows();
  $('scopeCount').textContent = `${filtered.length.toLocaleString('id-ID')} KK`;

  renderVisuals(filtered);
  renderTable(filtered);
  renderMatrix(filtered);
  if (state.view === 'map') renderMap();
}

function buildFieldHtml(key, val) {
  if (SELECT[key]) {
    const opts = SELECT[key]().map(o => `<option value="${esc(o)}" ${o === val ? 'selected' : ''}>${esc(o)}</option>`).join('');
    return `<select name="${esc(key)}" required><option value="">Pilih…</option>${opts}</select>`;
  }
  if (typeof TEXT !== 'undefined' && TEXT[key]) {
    const req = key === 'NAMA DESA' || key === 'DUSUN' ? 'required' : '';
    return `<input name="${esc(key)}" list="${esc(TEXT[key])}" value="${esc(val)}" ${req} placeholder="Ketik atau pilih…">`;
  }
  return `
    <div class="stepper">
      <button type="button" class="step-btn" data-step="-1" aria-label="Kurangi">−</button>
      <input name="${esc(key)}" type="number" min="0" inputmode="numeric" value="${n(val)}">
      <button type="button" class="step-btn" data-step="1" aria-label="Tambah">+</button>
    </div>`;
}

function updateJiwaHint() {
  const form = $('form');
  const hint = $('jiwaHintText');
  if (!hint) return;
  const l = n(form.elements['JUMLAH LAKI-LAKI']?.value);
  const p = n(form.elements['JUMLAH PEREMPUAN']?.value);
  const j = n(form.elements['JUMLAH JIWA']?.value);
  const sum = l + p;
  if (sum !== j) {
    hint.innerHTML = `Laki-laki + Perempuan = <b>${sum}</b> jiwa (Jumlah Jiwa: <b>${j}</b>)`;
    $('syncJiwaBtn').hidden = false;
  } else {
    hint.textContent = `Komposisi gender sesuai: ${sum} jiwa.`;
    $('syncJiwaBtn').hidden = true;
  }
}

function openForm(row) {
  state.editId = row ? row.ID : null;
  $('dlgT').textContent = row ? 'Ubah Data Penerima' : 'Tambah Penerima Baru';
  $('dlgSub').textContent = row ? `${row['NAMA DESA'] || ''} • Dusun ${row.DUSUN || '-'}` : 'Data baru akan langsung ditambahkan ke Google Sheets.';
  $('del').style.display = row ? '' : 'none';

  const getVal = k => {
    if (k === 'KEPALA KELUARGA') return row ? kk(row) : '';
    if (k === 'NAMA DESA' && !row) return state.desa || '';
    if (k === 'DUSUN' && !row) return state.dusun || '';
    if (k === 'JUMLAH KK' && !row) return 1;
    return row ? row[k] : (isTextField(k) ? '' : 0);
  };

  $('form').innerHTML = GROUPS.map(([groupName, fields]) => {
    const inputs = fields.map(k => `<label class="mac-field"><span>${esc(labelOf(k))}</span>${buildFieldHtml(k, getVal(k))}</label>`).join('');
    const hint = groupName.toLowerCase().includes('anggota')
      ? `<div class="jiwa-hint"><span id="jiwaHintText"></span><button type="button" class="mac-btn xs subtle" id="syncJiwaBtn" hidden>Samakan Jumlah Jiwa</button></div>`
      : '';
    return `<fieldset><legend>${esc(groupName)}</legend>${inputs}${hint}</fieldset>`;
  }).join('');

  updateJiwaHint();
  $('dlg').showModal();
}

async function save() {
  const form = $('form');
  if (!form.reportValidity()) return;
  if (state.editId && !state.hasIdCol) {
    return toast('Jalankan fungsi setup() di Apps Script sekali agar kolom ID tersedia');
  }

  const data = {};
  new FormData(form).forEach((v, k) => {
    data[k] = isTextField(k) ? String(v).trim() : n(v);
  });

  if (!data['NAMA DESA']) return toast('Nama desa wajib diisi');
  for (const k of Object.keys(SELECT)) {
    if (!data[k]) return toast(`${labelOf(k)} wajib dipilih`);
  }

  data['KEPALA KELUARGA LAKI-LAKI'] = data['KEPALA KELUARGA'] === 'Laki-laki' ? 1 : 0;
  data['KEPALA KELUARGA PEREMPUAN'] = data['KEPALA KELUARGA'] === 'Perempuan' ? 1 : 0;
  delete data['KEPALA KELUARGA'];

  $('save').disabled = true;
  try {
    if (state.editId) {
      await api({ action: 'update', id: state.editId, data });
      const target = state.rows.find(r => r.ID === state.editId);
      if (target) Object.assign(target, data);
      toast(state.isDemo ? 'Perubahan disimpan (Mode Demo)' : 'Tersimpan otomatis ke Google Sheets');
    } else {
      const res = await api({ action: 'create', data });
      state.rows.unshift({ ...data, ID: res.id });
      toast(state.isDemo ? 'Data ditambahkan (Mode Demo)' : 'Tersimpan otomatis ke Google Sheets');
    }
    $('dlg').close();
    fillLists();
    render();
  } catch (e) {
    toast('Gagal menyimpan: ' + e.message);
  } finally {
    $('save').disabled = false;
  }
}

async function del() {
  if (!state.hasIdCol) return toast('Jalankan setup() di Apps Script agar kolom ID tersedia');
  const btn = $('del');
  if (btn.dataset.confirm !== '1') {
    btn.dataset.confirm = '1';
    btn.textContent = 'Yakin Hapus?';
    return;
  }
  btn.disabled = true;
  try {
    await api({ action: 'delete', id: state.editId });
    state.rows = state.rows.filter(r => r.ID !== state.editId);
    $('dlg').close();
    fillLists();
    render();
    toast(state.isDemo ? 'Data dihapus (Mode Demo)' : 'Terhapus otomatis dari Google Sheets');
  } catch (e) {
    toast('Gagal menghapus: ' + e.message);
  } finally {
    btn.disabled = false;
  }
}

function exportCsv() {
  const filtered = getFilteredRows();
  if (!filtered.length) return toast('Tidak ada data untuk diekspor');

  const allKeys = ['ID', ...new Set(GROUPS.flatMap(([, fs]) => fs.flatMap(k => k === 'KEPALA KELUARGA' ? ['KEPALA KELUARGA LAKI-LAKI', 'KEPALA KELUARGA PEREMPUAN'] : [k])))];
  const csvCell = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [
    allKeys.map(csvCell).join(','),
    ...filtered.map(r => allKeys.map(k => csvCell(r[k])).join(',')),
  ];

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `seroja-2021-${(state.desa || 'semua-desa').toLowerCase().replace(/\s+/g, '-')}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Berhasil mengekspor ${filtered.length.toLocaleString('id-ID')} baris`);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const isDark = theme === 'dark';
  $('themeBtn').innerHTML = isDark
    ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
    : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  const preferred = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(preferred);
}

/* ==================== Event Bindings ==================== */
$('nav').onclick = e => {
  const btn = e.target.closest('.nav');
  if (!btn) return;
  state.desa = btn.dataset.d;
  state.dusun = '';
  state.page = 1;
  fillLists();
  render();
};

$('dusunNav').onclick = e => {
  const btn = e.target.closest('.nav');
  if (!btn) return;
  state.dusun = btn.dataset.du;
  state.page = 1;
  fillLists();
  render();
};

$('viewTabs').onclick = e => {
  const btn = e.target.closest('.seg-btn');
  if (btn) setView(btn.dataset.view);
};

$('chips').onclick = e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.chip = chip.dataset.chip;
  state.page = 1;
  render();
};

$('dusunFilter').onchange = e => {
  state.dusun = e.target.value;
  state.page = 1;
  render();
};

$('agamaFilter').onchange = e => {
  state.agama = e.target.value;
  state.page = 1;
  render();
};

$('q').oninput = () => {
  state.page = 1;
  render();
};

$('clearSearch').onclick = () => {
  $('q').value = '';
  state.page = 1;
  render();
  $('q').focus();
};

$('qualityBanner').onclick = e => {
  if (e.target.id === 'inspectIncomplete') {
    state.chip = 'incomplete';
    state.page = 1;
    setView('table');
    render();
  }
};

$('chartsGrid').onclick = e => {
  const goBtn = e.target.closest('[data-go]');
  if (goBtn) {
    setView(goBtn.dataset.go);
    return;
  }
  const chipEl = e.target.closest('[data-chip]');
  if (chipEl) {
    state.chip = chipEl.dataset.chip;
    state.page = 1;
    setView('table');
    render();
    return;
  }
  const drillDesa = e.target.closest('[data-drill-desa]');
  if (drillDesa) {
    state.desa = drillDesa.dataset.drillDesa;
    state.dusun = '';
    state.page = 1;
    fillLists();
    render();
    return;
  }
  const drillDusun = e.target.closest('[data-drill-dusun]');
  if (drillDusun) {
    state.dusun = drillDusun.dataset.drillDusun;
    state.page = 1;
    fillLists();
    render();
    return;
  }
  const jobEl = e.target.closest('[data-search-job]');
  if (jobEl) {
    $('q').value = jobEl.dataset.searchJob === 'Tidak Tercatat' ? '' : jobEl.dataset.searchJob;
    state.page = 1;
    setView('table');
    render();
    return;
  }
  const agEl = e.target.closest('[data-pick-agama]');
  if (agEl) {
    state.agama = agEl.dataset.pickAgama;
    $('agamaFilter').value = state.agama;
    state.page = 1;
    setView('table');
    render();
  }
};

// Hover tooltips on SVG / bar items
const tip = $('chartTip');
$('chartsGrid').addEventListener('mousemove', e => {
  const t = e.target.closest('[data-tip]');
  if (!t) { tip.hidden = true; return; }
  tip.textContent = t.dataset.tip;
  tip.hidden = false;
  tip.style.left = Math.min(window.innerWidth - 260, e.clientX + 12) + 'px';
  tip.style.top = (e.clientY - 34) + 'px';
});
$('chartsGrid').addEventListener('mouseleave', () => { tip.hidden = true; });

$('list').onclick = e => {
  if (e.target.id === 'resetFiltersBtn') {
    state.desa = '';
    state.dusun = '';
    state.chip = 'all';
    state.agama = '';
    $('q').value = '';
    state.page = 1;
    fillLists();
    render();
    return;
  }
  if (e.target.id === 'switchDemoFallback') {
    localStorage.setItem(STORAGE_KEYS.api, '__DEMO__');
    load();
    return;
  }
  const th = e.target.closest('th.sortable');
  if (th) {
    const key = th.dataset.sort;
    state.sortDir = state.sortKey === key && state.sortDir === 'asc' ? 'desc' : 'asc';
    state.sortKey = key;
    render();
    return;
  }
  const tr = e.target.closest('tr.r');
  if (tr) {
    const row = state.rows.find(r => r.ID === tr.dataset.id);
    if (row) openForm(row);
  }
};

$('matrixList').onclick = e => {
  const tr = e.target.closest('tr[data-matrix-desa]');
  if (!tr) return;
  state.desa = tr.dataset.matrixDesa === '-' ? '' : tr.dataset.matrixDesa;
  state.dusun = tr.dataset.matrixDusun === '-' ? '' : tr.dataset.matrixDusun;
  state.page = 1;
  fillLists();
  setView('table');
  render();
};

$('pagination').onclick = e => {
  if (e.target.id === 'prevPage' && state.page > 1) { state.page--; render(); }
  else if (e.target.id === 'nextPage') { state.page++; render(); }
};

$('form').addEventListener('click', e => {
  const stepBtn = e.target.closest('.step-btn');
  if (stepBtn) {
    const input = stepBtn.parentElement.querySelector('input');
    input.value = Math.max(0, n(input.value) + Number(stepBtn.dataset.step));
    updateJiwaHint();
    return;
  }
  if (e.target.id === 'syncJiwaBtn') {
    const form = $('form');
    const sum = n(form.elements['JUMLAH LAKI-LAKI']?.value) + n(form.elements['JUMLAH PEREMPUAN']?.value);
    if (form.elements['JUMLAH JIWA']) form.elements['JUMLAH JIWA'].value = sum;
    updateJiwaHint();
  }
});
$('form').addEventListener('input', updateJiwaHint);

$('add').onclick = () => openForm(null);
$('save').onclick = save;
$('cancel').onclick = () => $('dlg').close();
$('closeDlg').onclick = () => $('dlg').close();
$('del').onclick = del;
$('dlg').addEventListener('close', () => {
  $('del').dataset.confirm = '';
  $('del').textContent = 'Hapus';
});

$('refreshBtn').onclick = load;
$('exportBtn').onclick = exportCsv;
$('themeBtn').onclick = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

$('openSettings').onclick = () => {
  $('apiInput').value = getActiveApiUrl();
  $('apiDlg').showModal();
};
$('closeApiDlg').onclick = () => $('apiDlg').close();
$('cancelApiBtn').onclick = () => $('apiDlg').close();

$('saveApiBtn').onclick = () => {
  const val = $('apiInput').value.trim();
  if (!val) return toast('Masukkan URL Web App atau pilih Mode Demo');
  if (!/^https?:\/\//i.test(val)) return toast('URL harus diawali https:// atau http://');
  localStorage.setItem(STORAGE_KEYS.api, val);
  $('apiDlg').close();
  load();
};

$('useDemoBtn').onclick = () => {
  localStorage.setItem(STORAGE_KEYS.api, '__DEMO__');
  $('apiDlg').close();
  load();
  toast('Beralih ke Mode Demo lokal');
};

$('resetDemo').onclick = () => {
  localStorage.removeItem(STORAGE_KEYS.demo);
  load();
  toast('Data demo dikembalikan ke awal');
};

document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT' && !$('dlg').open && !$('apiDlg').open) {
    e.preventDefault();
    $('q').focus();
  }
});

function applySidebar(open) {
  state.sidebarOpen = Boolean(open);
  $('appWindow').classList.toggle('sidebar-closed', !state.sidebarOpen);
  $('sidebar').setAttribute('aria-hidden', 'false');
  const toggleBtn = $('toggleSidebarBtn');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', state.sidebarOpen ? 'true' : 'false');
    toggleBtn.title = state.sidebarOpen ? 'Tutup Sidebar' : 'Buka Sidebar';
  }
  localStorage.setItem(STORAGE_KEYS.sidebar, state.sidebarOpen ? '1' : '0');
  setTimeout(() => window.dispatchEvent(new Event('resize')), 240);
}

function initSidebar() {
  const saved = localStorage.getItem(STORAGE_KEYS.sidebar);
  applySidebar(saved === null ? true : saved === '1');
}

/* Init */
document.title = APP_TITLE;
$('appTitle').textContent = APP_TITLE;
$('sideLabel').textContent = SIDEBAR_LABEL;
$('toggleSidebarBtn').onclick = () => applySidebar(!state.sidebarOpen);
$('closeSidebarBtn').onclick = () => applySidebar(false);
$('openSidebarRailBtn').onclick = () => applySidebar(true);
$('railNav').onclick = e => {
  const viewBtn = e.target.closest('[data-rail-view]');
  if (viewBtn) setView(viewBtn.dataset.railView);
};
$('railAddBtn').onclick = () => openForm(null);
$('railSettingsBtn').onclick = () => $('openSettings').click();
initSidebar();
initTheme();
setView('visual');
load();
