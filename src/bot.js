const TelegramBot = require('node-telegram-bot-api');
const { uploadImageToDrive } = require('./googleDrive');
require('dotenv').config();

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('❌ TELEGRAM_BOT_TOKEN tidak ditemukan di file .env');
  console.error('📝 Pastikan file .env sudah dibuat dan berisi token bot yang valid');
  process.exit(1);
}

console.log('🔑 Bot token loaded successfully');
const bot = new TelegramBot(token, { polling: true });

console.log('Telegram bot is running...');

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  
  try {
    if (msg.photo) {
      await bot.sendMessage(chatId, '📷 Gambar diterima! Sedang mengupload ke Google Drive...');
      
      const photo = msg.photo[msg.photo.length - 1];
      const fileId = photo.file_id;
      
      const file = await bot.getFile(fileId);
      const fileUrl = `https://api.telegram.org/file/bot${token}/${file.file_path}`;
      
      const fileName = `telegram_image_${Date.now()}.jpg`;
      
      try {
        const driveFileId = await uploadImageToDrive(fileUrl, fileName);
        
        await bot.sendMessage(chatId, `✅ Gambar berhasil disimpan ke Google Drive!\n\n📁 File ID: ${driveFileId}\n🔗 Lihat di web: http://localhost:3000`);
        
        console.log(`Image uploaded successfully: ${fileName} -> ${driveFileId}`);
      } catch (uploadError) {
        console.error('Upload error:', uploadError);
        await bot.sendMessage(chatId, '❌ Gagal mengupload gambar ke Google Drive. Silakan coba lagi.');
      }
    } else if (msg.text) {
      if (msg.text === '/start') {
        await bot.sendMessage(chatId, 
          '🤖 Selamat datang di Bot Penyimpan Gambar!\n\n' +
          '📷 Kirim gambar kepada saya dan saya akan menyimpannya ke Google Drive Anda secara otomatis.\n\n' +
          '🔗 Anda dapat melihat semua gambar yang tersimpan di: http://localhost:3000'
        );
      } else {
        await bot.sendMessage(chatId, '📷 Silakan kirim gambar untuk disimpan ke Google Drive!');
      }
    }
  } catch (error) {
    console.error('Bot error:', error);
    await bot.sendMessage(chatId, '❌ Terjadi kesalahan. Silakan coba lagi.');
  }
});

bot.on('polling_error', (error) => {
  console.error('Polling error:', error);
});