console.log('🔧 CARA MUDAH MENDAPATKAN REFRESH TOKEN GOOGLE DRIVE');
console.log('================================================\n');

console.log('📋 Ikuti langkah-langkah berikut:\n');

console.log('1️⃣ Buka Google OAuth 2.0 Playground:');
console.log('   https://developers.google.com/oauthplayground/\n');

console.log('2️⃣ Di sebelah kiri, scroll ke "Drive API v3" dan pilih:');
console.log('   ✅ https://www.googleapis.com/auth/drive.file\n');

console.log('3️⃣ Klik "Authorize APIs" (tombol biru)\n');

console.log('4️⃣ Login dengan akun Google yang akan digunakan untuk menyimpan gambar\n');

console.log('5️⃣ Klik "Allow" untuk memberikan permission\n');

console.log('6️⃣ Klik "Exchange authorization code for tokens" (tombol biru)\n');

console.log('7️⃣ Copy "Refresh Token" yang muncul\n');

console.log('8️⃣ Paste refresh token ke file .env:');
console.log('   GOOGLE_REFRESH_TOKEN=your_refresh_token_here\n');

console.log('✅ Setelah itu jalankan: npm start\n');

console.log('💡 Tips: Pastikan menggunakan akun Google yang sama dengan Client ID/Secret');