
const path = require('path');
const fs = require('fs');

// Test the upload function directly
async function testDirectUpload() {
  try {
    // Import the upload function
    const { uploadFileToS3 } = require('./app/lib/s3');
    
    // Create a test buffer
    const testBuffer = Buffer.from('test image content', 'utf8');
    const fileName = 'test_image.png';
    const contentType = 'image/png';
    
    console.log('Testing direct upload function...');
    console.log('Buffer size:', testBuffer.length);
    console.log('File name:', fileName);
    console.log('Content type:', contentType);
    
    // Call the upload function directly
    const result = await uploadFileToS3(testBuffer, fileName, contentType);
    
    console.log('Upload result:', result);
    
  } catch (error) {
    console.error('Direct upload test error:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
  }
}

testDirectUpload();
