const { google } = require('googleapis');
require('dotenv').config();

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

// Authorization code yang Anda dapatkan
const authCode = '4/0AVMBsJj_H5T7j8HiSGP3dR_LGMwFWoPBq22KWRD8jex51BpiK8r8jb61YC83_0WNdyOIxw';

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

console.log('🔄 Converting authorization code to refresh token...\n');

oauth2Client.getToken(authCode, (err, token) => {
  if (err) {
    console.error('❌ Error getting token:', err.message);
    console.log('\n💡 Solusi:');
    console.log('1. Authorization code mungkin sudah expired (hanya valid 10 menit)');
    console.log('2. Coba dapatkan authorization code baru');
    console.log('3. Atau gunakan Google OAuth Playground untuk mendapatkan refresh token langsung');
    return;
  }
  
  console.log('✅ Token berhasil didapat!');
  console.log('\n📋 Copy refresh token ini ke file .env:');
  console.log(`GOOGLE_REFRESH_TOKEN=${token.refresh_token}`);
  console.log('\n🔧 Juga copy access token ini jika diperlukan:');
  console.log(`ACCESS_TOKEN=${token.access_token}`);
  console.log('\n📅 Token expires at:', new Date(token.expiry_date));
});