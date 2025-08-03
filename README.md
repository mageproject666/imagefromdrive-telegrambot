# 📷 Telegram to Google Drive Image Saver

Sistem otomatis untuk menyimpan gambar dari Telegram bot ke Google Drive dan menampilkannya dalam galeri web yang menarik.

## 🚀 Fitur

- ✅ Menerima gambar dari Telegram bot
- ✅ Upload otomatis ke Google Drive
- ✅ Galeri web responsif untuk melihat gambar
- ✅ Organisasi gambar dalam folder khusus
- ✅ Interface yang user-friendly

## 📋 Persiapan

### 1. Setup Google Drive API

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang ada
3. Aktifkan Google Drive API
4. Buat credentials (OAuth 2.0 Client ID)
5. Download file JSON credentials
6. Dapatkan refresh token menggunakan OAuth 2.0 playground

### 2. Setup Telegram Bot

Bot Telegram Anda sudah tersedia:
- **Name**: saveimagebymproject_bot
- **Username**: @saveimagebymproject_bot
- **Token**: `8326887567:AAGuYYGKic46caCHyL9qfLsUZFLbJ6EPomo`

## 🛠️ Instalasi

1. **Clone atau download project ini**
   ```bash
   cd imagefromdrive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit file `.env` dan isi dengan konfigurasi Anda:
   ```env
   TELEGRAM_BOT_TOKEN=8326887567:AAGuYYGKic46caCHyL9qfLsUZFLbJ6EPomo
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback
   GOOGLE_REFRESH_TOKEN=your_refresh_token
   GOOGLE_DRIVE_FOLDER_ID=your_folder_id
   WEB_PORT=3000
   ```

## 🚀 Menjalankan Aplikasi

### 1. Jalankan Telegram Bot
```bash
npm start
```

### 2. Jalankan Web Server (terminal terpisah)
```bash
npm run web
```

### 3. Akses Web Interface
Buka browser dan kunjungi: `http://localhost:3000`

## 📱 Cara Penggunaan

1. **Kirim gambar ke bot Telegram** (@saveimagebymproject_bot)
2. **Bot akan otomatis menyimpan** gambar ke Google Drive
3. **Lihat galeri gambar** di web interface (http://localhost:3000)

## 📁 Struktur Project

```
imagefromdrive/
├── src/
│   ├── bot.js              # Telegram bot handler
│   ├── googleDrive.js      # Google Drive API integration
│   └── web.js              # Web server untuk galeri
├── views/
│   ├── index.ejs           # Halaman galeri utama
│   └── error.ejs           # Halaman error
├── temp/                   # Folder temporary (dibuat otomatis)
├── .env.example            # Template environment variables
├── package.json            # Dependencies dan scripts
└── README.md               # Dokumentasi ini
```

## 🔧 Konfigurasi Tambahan

### Google Drive Folder
- Jika `GOOGLE_DRIVE_FOLDER_ID` tidak diset, sistem akan membuat folder "Telegram Images" otomatis
- Semua gambar akan tersimpan dalam folder ini
- Folder akan dibuat dengan permission publik untuk viewing

### Port Web Server
- Default port: 3000
- Dapat diubah melalui environment variable `WEB_PORT`

## 🛡️ Keamanan

- Bot token sudah disediakan dalam project ini
- Google credentials harus diisi sesuai dengan akun Google Drive Anda
- Pastikan refresh token valid dan tidak expired
- File temporary akan otomatis dihapus setelah upload

## 🔍 Troubleshooting

### Bot tidak merespon
- Pastikan token bot valid
- Cek koneksi internet
- Lihat log error di console

### Upload ke Drive gagal
- Pastikan Google credentials benar
- Cek quota Google Drive API
- Pastikan refresh token masih valid

### Web interface tidak muncul
- Pastikan port 3000 tidak digunakan aplikasi lain
- Cek apakah Google Drive API credentials sudah benar

## 📞 Support

Jika mengalami masalah, silakan cek:
1. Log error di console aplikasi
2. Konfigurasi environment variables
3. Koneksi internet dan API quotas

## 🎯 Development

Untuk development dengan auto-reload:
```bash
npm run dev
```

Happy coding! 🚀