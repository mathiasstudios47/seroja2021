/* =========================================================
   KONFIGURASI — ubah file ini untuk menyesuaikan aplikasi
   ========================================================= */

// URL Web App Apps Script (akhiran /exec)
// Jika masih placeholder, aplikasi otomatis masuk ke Mode Demo lokal agar bisa diuji.
const API_URL = 'PASTE_URL_WEB_APP_APPS_SCRIPT_DI_SINI';

// Judul aplikasi (tab browser dan header)
const APP_TITLE = 'Data Penerima Manfaat Bencana Seroja Kabupaten Malaka 2021';
const SIDEBAR_LABEL = 'Seroja 2021 • Malaka';

// Pilihan dropdown & saran desa awal
const AGAMA = ['Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];
const JK = ['Laki-laki', 'Perempuan'];
const DESA_SUGGESTIONS = ['Railor Tahak', 'Lawalu', 'Fahiluka'];

// Koordinat Peta Kabupaten Malaka, NTT & Pin Desa (dapat ditambah jika ada desa baru)
const MALAKA_MAP_CENTER = [-9.585, 124.945];
const MALAKA_MAP_ZOOM = 12;
const DESA_COORDS = {
  'Railor Tahak': {
    lat: -9.5900,
    lng: 124.9740,
    kecamatan: 'Malaka Tengah',
    kabupaten: 'Kab. Malaka, NTT',
    keterangan: 'Wilayah pesisir & dataran rendah Kec. Malaka Tengah',
  },
  'Lawalu': {
    lat: -9.6239,
    lng: 124.9560,
    kecamatan: 'Malaka Tengah',
    kabupaten: 'Kab. Malaka, NTT',
    keterangan: 'Wilayah Kec. Malaka Tengah bagian selatan',
  },
  'Fahiluka': {
    lat: -9.6127,
    lng: 124.9681,
    kecamatan: 'Malaka Tengah',
    kabupaten: 'Kab. Malaka, NTT',
    keterangan: 'Wilayah Bolan / Kec. Malaka Tengah',
  },
};

// Isian teks dengan saran otomatis (diambil dari data yang ada)
const TEXT = {
  'NAMA DESA': 'dl-desa',
  'DUSUN': 'dl-dusun',
  'PEKERJAAN': 'dl-kerja',
};

// Label ramah pengguna untuk tampilan UI (tanpa mengubah nama kolom di Google Sheet)
const FIELD_LABELS = {
  'NAMA DESA': 'Nama Desa',
  'DUSUN': 'Dusun',
  'KEPALA KELUARGA': 'Jenis Kelamin KK',
  'PEKERJAAN': 'Pekerjaan',
  'AGAMA': 'Agama',
  'USIA': 'Usia (Tahun)',
  'JUMLAH KK': 'Jumlah KK',
  'JUMLAH JIWA': 'Jumlah Jiwa',
  'JUMLAH LAKI-LAKI': 'Laki-laki',
  'JUMLAH PEREMPUAN': 'Perempuan',
  'BALITA (0-5 THN)': 'Balita (0–5 Thn)',
  'ANAK (6-18 THN)': 'Anak (6–18 Thn)',
  'DEWASA (19-59 THN)': 'Dewasa (19–59 Thn)',
  'LANSIA (>60 THN)': 'Lansia (>60 Thn)',
  'IBU MENYUSUI': 'Ibu Menyusui',
  'IBU HAMIL': 'Ibu Hamil',
  'DISABILITAS FISIK': 'Disabilitas Fisik',
  'DISABILITAS SENSORIK': 'Disabilitas Sensorik',
  'DISABILITAS MENTAL': 'Disabilitas Mental',
  'PAKET PERTANIAN': 'Paket Pertanian',
  'PAKET PETERNAKAN': 'Paket Peternakan',
  'PAKET PRIKANAN': 'Paket Perikanan',
  'YANG BELUM MENERIMA PAKET BANTUAN': 'Belum Menerima Bantuan',
};

// Kelompok isian di form tambah/ubah (nama field harus sama dengan header di Sheet)
const GROUPS = [
  ['Identitas Penerima', ['NAMA DESA', 'DUSUN', 'KEPALA KELUARGA', 'PEKERJAAN', 'AGAMA', 'USIA', 'JUMLAH KK']],
  ['Komposisi Anggota Keluarga', ['JUMLAH JIWA', 'JUMLAH LAKI-LAKI', 'JUMLAH PEREMPUAN', 'BALITA (0-5 THN)', 'ANAK (6-18 THN)', 'DEWASA (19-59 THN)', 'LANSIA (>60 THN)', 'IBU MENYUSUI', 'IBU HAMIL']],
  ['Kelompok Disabilitas', ['DISABILITAS FISIK', 'DISABILITAS SENSORIK', 'DISABILITAS MENTAL']],
  ['Status Paket Bantuan', ['PAKET PERTANIAN', 'PAKET PETERNAKAN', 'PAKET PRIKANAN', 'YANG BELUM MENERIMA PAKET BANTUAN']],
];

// Kolom yang tampil di tabel
const COLS = [
  'NAMA DESA',
  'DUSUN',
  'KEPALA KELUARGA',
  'PEKERJAAN',
  'AGAMA',
  'USIA',
  'JUMLAH JIWA',
  'PAKET PERTANIAN',
  'PAKET PETERNAKAN',
  'PAKET PRIKANAN',
];

// Jumlah baris per halaman di tabel
const PAGE_SIZE = 25;
