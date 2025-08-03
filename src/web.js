const express = require('express');
const path = require('path');
const { getImagesFromDrive, getImageStream } = require('./googleDrive');
require('dotenv').config();

const app = express();
const PORT = process.env.WEB_PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', async (req, res) => {
  try {
    const images = await getImagesFromDrive();
    res.render('index', { images, title: 'Galeri Gambar dari Telegram' });
  } catch (error) {
    console.error('Error fetching images:', error);
    res.render('error', { error: 'Gagal memuat gambar dari Google Drive' });
  }
});

app.get('/api/images', async (req, res) => {
  try {
    const images = await getImagesFromDrive();
    console.log('📋 Images fetched:', images.length);
    res.json({ success: true, images });
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/debug/images', async (req, res) => {
  try {
    const images = await getImagesFromDrive();
    res.json({ 
      success: true, 
      count: images.length,
      images: images.map(img => ({
        id: img.id,
        name: img.name,
        createdTime: img.createdTime,
        hasWebViewLink: !!img.webViewLink,
        hasWebContentLink: !!img.webContentLink
      }))
    });
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/image/:fileId', async (req, res) => {
  try {
    const { fileId } = req.params;
    console.log(`🖼️ Requesting image: ${fileId}`);
    
    const imageStream = await getImageStream(fileId);
    
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    
    imageStream.pipe(res);
    
    imageStream.on('end', () => {
      console.log(`✅ Image served successfully: ${fileId}`);
    });
    
    imageStream.on('error', (error) => {
      console.error(`❌ Stream error for ${fileId}:`, error);
      if (!res.headersSent) {
        res.status(500).send('Error streaming image');
      }
    });
    
  } catch (error) {
    console.error(`❌ Error serving image ${req.params.fileId}:`, error.message);
    res.status(404).send(`Image not found: ${error.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`Web server is running on http://localhost:${PORT}`);
});