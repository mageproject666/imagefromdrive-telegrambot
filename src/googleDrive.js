const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
const https = require('https');
require('dotenv').config();

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN
});

const drive = google.drive({ version: 'v3', auth: oauth2Client });

async function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const tempPath = path.join(__dirname, '../temp');
    
    if (!fs.existsSync(tempPath)) {
      fs.mkdirSync(tempPath, { recursive: true });
    }
    
    const filePath = path.join(tempPath, filename);
    const file = fs.createWriteStream(filePath);
    
    https.get(url, (response) => {
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        resolve(filePath);
      });
      
      file.on('error', (err) => {
        fs.unlink(filePath, () => {});
        reject(err);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function createFolderIfNotExists(folderName = 'Telegram Images') {
  try {
    const response = await drive.files.list({
      q: `name='${folderName}' and mimeType='application/vnd.google-apps.folder'`,
      fields: 'files(id, name)',
    });

    if (response.data.files.length > 0) {
      return response.data.files[0].id;
    }

    const folderMetadata = {
      name: folderName,
      mimeType: 'application/vnd.google-apps.folder',
    };

    const folder = await drive.files.create({
      resource: folderMetadata,
      fields: 'id',
    });

    console.log(`Folder created: ${folderName} (ID: ${folder.data.id})`);
    return folder.data.id;
  } catch (error) {
    console.error('Error creating folder:', error);
    throw error;
  }
}

async function uploadImageToDrive(imageUrl, filename) {
  try {
    const tempFilePath = await downloadImage(imageUrl, filename);
    
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID || await createFolderIfNotExists();
    
    const fileMetadata = {
      name: filename,
      parents: [folderId],
    };

    const media = {
      mimeType: 'image/jpeg',
      body: fs.createReadStream(tempFilePath),
    };

    const response = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: 'id',
    });

    await drive.permissions.create({
      fileId: response.data.id,
      resource: {
        role: 'reader',
        type: 'anyone',
      },
    });

    fs.unlink(tempFilePath, (err) => {
      if (err) console.error('Error deleting temp file:', err);
    });

    return response.data.id;
  } catch (error) {
    console.error('Error uploading to Google Drive:', error);
    throw error;
  }
}

async function getImagesFromDrive() {
  try {
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID || await createFolderIfNotExists();
    
    const response = await drive.files.list({
      q: `'${folderId}' in parents and mimeType contains 'image/'`,
      fields: 'files(id, name, createdTime, webViewLink, webContentLink)',
      orderBy: 'createdTime desc',
    });

    return response.data.files;
  } catch (error) {
    console.error('Error getting images from Google Drive:', error);
    throw error;
  }
}

async function getImageStream(fileId) {
  try {
    console.log(`📥 Fetching image stream for: ${fileId}`);
    
    // First, check if file exists and is accessible
    const fileInfo = await drive.files.get({
      fileId: fileId,
      fields: 'id, name, mimeType, size'
    });
    
    console.log(`📋 File info:`, fileInfo.data);
    
    // Get the actual file content
    const response = await drive.files.get({
      fileId: fileId,
      alt: 'media'
    }, { responseType: 'stream' });
    
    console.log(`✅ Stream obtained for: ${fileInfo.data.name}`);
    return response.data;
    
  } catch (error) {
    console.error(`❌ Error getting image stream for ${fileId}:`, error.message);
    
    if (error.code === 404) {
      throw new Error(`File not found: ${fileId}`);
    } else if (error.code === 403) {
      throw new Error(`Access denied: ${fileId}`);
    } else {
      throw new Error(`Failed to get image: ${error.message}`);
    }
  }
}

module.exports = {
  uploadImageToDrive,
  getImagesFromDrive,
  createFolderIfNotExists,
  getImageStream
};