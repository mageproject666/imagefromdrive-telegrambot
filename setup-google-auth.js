const { google } = require('googleapis');
const readline = require('readline');
require('dotenv').config();

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

const SCOPES = ['https://www.googleapis.com/auth/drive.file'];

function getAccessToken() {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
    prompt: 'consent'
  });

  console.log('🔗 Buka URL ini di browser untuk authorize aplikasi:');
  console.log(authUrl);
  console.log('\n');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question('📝 Masukkan authorization code yang muncul di halaman browser: ', (code) => {
    rl.close();
    
    oauth2Client.getToken(code, (err, token) => {
      if (err) {
        console.error('❌ Error retrieving access token:', err);
        return;
      }
      
      console.log('\n✅ Token berhasil didapat!');
      console.log('📋 Copy refresh token ini ke file .env:');
      console.log(`GOOGLE_REFRESH_TOKEN=${token.refresh_token}`);
      console.log('\n🔧 Update file .env Anda dengan refresh token di atas.');
    });
  });
}

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error('❌ GOOGLE_CLIENT_ID dan GOOGLE_CLIENT_SECRET harus diisi di file .env');
  console.error('📝 Dapatkan credentials dari Google Cloud Console');
  process.exit(1);
}

getAccessToken();