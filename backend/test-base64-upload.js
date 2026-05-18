const axios = require('axios');
const fs = require('fs');

const API_URL = 'http://localhost:5000/api';

async function test() {
  try {
    console.log('Testing base64 image upload...\n');

    // Step 1: Login
    console.log('1. Logging in...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@example.com',
      password: 'password123'
    });
    const token = loginRes.data.token;
    console.log('✓ Login successful\n');

    // Step 2: Create a test image (PNG)
    console.log('2. Creating test image...');
    const testImage = Buffer.from([
      0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
      0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE, 0x00, 0x00, 0x00,
      0x0C, 0x49, 0x44, 0x41, 0x54, 0x08, 0x99, 0x63, 0xF8, 0xCF, 0xC0, 0x00,
      0x00, 0x00, 0x03, 0x00, 0x01, 0x0B, 0x40, 0x53, 0x1D, 0x00, 0x00, 0x00,
      0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
    ]);
    const base64Image = testImage.toString('base64');
    console.log(`✓ Test image created (${base64Image.length} bytes base64)\n`);

    // Step 3: Send base64 image to backend
    console.log('3. Sending base64 image to backend...');
    try {
      const uploadRes = await axios.post(`${API_URL}/cars/upload-base64`, 
        {
          images: [
            {
              data: base64Image,
              filename: 'test-image.png'
            }
          ]
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      console.log(`✓ Upload successful!`);
      console.log('Response:', uploadRes.data);
    } catch (err) {
      console.log(`✗ Upload failed with status ${err.response?.status}`);
      console.log('Error:', err.response?.data);
      
      // If endpoint doesn't exist, let's try the regular upload-images endpoint
      console.log('\nTrying regular /upload-images endpoint...');
      try {
        const uploadRes2 = await axios.post(`${API_URL}/cars/upload-images`, 
          {
            images: [base64Image]
          },
          {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        );
        console.log(`✓ Upload successful!`);
        console.log('Response:', uploadRes2.data);
      } catch (err2) {
        console.log(`✗ Also failed: ${err2.response?.status}`);
        console.log('Error:', err2.response?.data);
      }
    }

  } catch (err) {
    console.error('Test failed:', err.message);
  }
}

test();
