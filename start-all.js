const { spawn } = require('child_process');

console.log('🚀 Starting Telegram to Google Drive Image Saver System...\n');

// Start Telegram Bot
console.log('📱 Starting Telegram Bot...');
const bot = spawn('npm', ['start'], { stdio: 'inherit' });

// Start Web Server after 2 seconds
setTimeout(() => {
  console.log('\n🌐 Starting Web Server...');
  const web = spawn('npm', ['run', 'web'], { stdio: 'inherit' });
  
  web.on('error', (error) => {
    console.error('❌ Web server error:', error);
  });
}, 2000);

bot.on('error', (error) => {
  console.error('❌ Bot error:', error);
});

console.log('\n✅ System started successfully!');
console.log('📱 Bot: @saveimagebymproject_bot');
console.log('🌐 Web: http://localhost:3000');
console.log('\n💡 Tekan Ctrl+C untuk stop semua service');

process.on('SIGINT', () => {
  console.log('\n🛑 Stopping all services...');
  bot.kill('SIGINT');
  process.exit(0);
});