/* =========================================================
   KONFIGURASI — ubah file ini untuk menyesuaikan aplikasi
   ========================================================= */

// URL Web App Apps Script (akhiran /exec)
const API_URL = 'PASTE_URL_WEB_APP_APPS_SCRIPT_DI_SINI';

// Judul aplikasi (tab browser dan header)
const APP_TITLE = 'Data Penerima Manfaat Bencana Seroja Kabupaten Malaka 2021';
const SIDEBAR_LABEL = 'Seroja 2021, Malaka';

// Pilihan dropdown
const AGAMA = ['Islam','Kristen Protestan','Katolik','Hindu','Buddha','Konghucu'];
const JK = ['Laki-laki','Perempuan'];

// Isian teks dengan saran otomatis (diambil dari data yang ada)
const TEXT = {'DUSUN':'dl-dusun','PEKERJAAN':'dl-kerja'};

// Kelompok isian di form tambah/ubah (nama harus sama dengan header di Sheet)
const GROUPS = [
 ['Identitas',['NAMA DESA','DUSUN','KEPALA KELUARGA','PEKERJAAN','AGAMA','USIA','JUMLAH KK']],
 ['Anggota keluarga',['JUMLAH JIWA','JUMLAH LAKI-LAKI','JUMLAH PEREMPUAN','BALITA (0-5 THN)','ANAK (6-18 THN)','DEWASA (19-59 THN)','LANSIA (>60 THN)','IBU MENYUSUI','IBU HAMIL']],
 ['Disabilitas',['DISABILITAS FISIK','DISABILITAS SENSORIK','DISABILITAS MENTAL']],
 ['Paket bantuan',['PAKET PERTANIAN','PAKET PETERNAKAN','PAKET PRIKANAN','YANG BELUM MENERIMA PAKET BANTUAN']]];

// Kolom yang tampil di tabel
const COLS = ['NAMA DESA','DUSUN','KEPALA KELUARGA','PEKERJAAN','AGAMA','USIA','JUMLAH JIWA','PAKET PERTANIAN','PAKET PETERNAKAN','PAKET PRIKANAN'];
