
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

async function testUpload() {
  try {
    // Create a test image file
    const testImagePath = path.join(__dirname, 'test_image.png');
    const testContent = Buffer.from('test image content');
    fs.writeFileSync(testImagePath, testContent);
    
    // Create FormData
    const formData = new FormData();
    formData.append('file', fs.createReadStream(testImagePath), {
      filename: 'test_image.png',
      contentType: 'image/png'
    });
    
    console.log('Testing upload API...');
    
    // Test upload endpoint
    const response = await fetch('http://localhost:3000/api/upload', {
      method: 'POST',
      body: formData,
      headers: {
        ...formData.getHeaders(),
        // We'll need to add authentication headers
      }
    });
    
    const result = await response.json();
    console.log('Upload response:', response.status, result);
    
    // Clean up
    fs.unlinkSync(testImagePath);
    
  } catch (error) {
    console.error('Test upload error:', error);
  }
}

testUpload();
