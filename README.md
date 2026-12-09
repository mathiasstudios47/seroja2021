# Data Penerima Manfaat Bencana Seroja Kabupaten Malaka 2021

Desa Railor Tahak, Lawalu, dan Fahiluka. Data disimpan di Google Sheets (Apps Script sebagai API), tampilan web di Vercel. Responsif untuk desktop dan HP.

## Isi folder
| File | Fungsi | Perlu diubah? |
|---|---|---|
| `config.js` | URL API, judul, pilihan dropdown, isian form, kolom tabel | Ya, di sini tempat kustomisasi |
| `style.css` | Warna, ukuran, tampilan desktop/mobile | Jika ingin ganti tampilan |
| `index.html` | Kerangka halaman | Jarang |
| `app.js` | Logika tambah/ubah/hapus | Jarang |
| `Code.gs` | Disalin ke Apps Script (tidak ikut ke Vercel) | Jarang |
| `serve.ps1` | Server lokal PowerShell untuk `localhost` | Tidak |
| `vercel.json`, `.vercelignore` | Pengaturan Vercel | Tidak |

## 0. Jalankan di localhost (Terminal)
Dari folder proyek, jalankan:
```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```
Lalu buka **http://localhost:8080** di browser. Jika `API_URL` di `config.js` belum diisi, aplikasi otomatis berjalan dalam **Mode Demo Lokal** sehingga tampilan dan fitur tambah/ubah/hapus bisa langsung diuji.

## 1. Apps Script
1. Upload Excel ke Google Drive → buka sebagai Google Sheets. Data ada di tab paling kiri (idealnya bernama `PENERIMA MANFAAT`).
2. Extensions → Apps Script → tempel isi `Code.gs` → Save.
3. Run `setup` (sekali), lalu Run `rapikanAgama` (sekali).
4. Deploy → New deployment → Web app. Execute as: Me, Who has access: Anyone. Salin URL `/exec`.
5. Setiap mengubah `Code.gs`: Deploy → Manage deployments → Edit → Version: New.

## 2. Hubungkan web
Buka `config.js`, isi `API_URL` dengan URL `/exec`.

## 3. GitHub + Vercel
```bash
git init && git add . && git commit -m "Data penerima manfaat Seroja Malaka"
git branch -M main
git remote add origin https://github.com/USERNAME/seroja-malaka.git
git push -u origin main
```
Vercel → Add New Project → Import repo → Framework: Other → Deploy. Setiap push berikutnya akan deploy otomatis.

## Contoh kustomisasi
- Ganti warna utama: `--accent` di `style.css`.
- Tambah kolom di tabel: tambahkan nama header ke `COLS` di `config.js`.
- Tambah isian baru: buat kolom di Sheet, lalu tambahkan namanya ke salah satu grup di `GROUPS`.

## Catatan keamanan
Siapa pun yang tahu URL Web App bisa membaca dan mengubah data. Jangan sebarkan link Vercel ke publik; pertimbangkan Vercel Password Protection.
