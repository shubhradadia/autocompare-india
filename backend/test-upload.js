const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const API_URL = 'http://localhost:5000/api';

async function test() {
  try {
    console.log('Testing upload endpoint...\n');

    // Step 1: Login
    console.log('1. Logging in...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@example.com',
      password: 'password123'
    });
    const token = loginRes.data.token;
    console.log('✓ Login successful');
    console.log(`Token: ${token.substring(0, 30)}...\n`);

    // Step 2: Test GET endpoint first
    console.log('2. Testing GET /api/cars (should work)...');
    try {
      const carsRes = await axios.get(`${API_URL}/cars`);
      console.log(`✓ GET /cars works - returned ${carsRes.data.count} cars\n`);
    } catch (err) {
      console.log(`✗ GET /cars failed: ${err.response?.status}\n`);
    }

    // Step 3: Test POST /cars (create car)
    console.log('3. Testing POST /api/cars (create car)...');
    try {
      const createRes = await axios.post(`${API_URL}/cars`, 
        {
          name: 'Test Car',
          brand: 'Maruti',
          price: 500000,
          fuelType: 'Petrol',
          transmission: 'Manual',
          mileage: '20 km/l',
          engine: '1.2L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      console.log(`✓ POST /cars works\n`);
    } catch (err) {
      console.log(`✗ POST /cars failed: ${err.response?.status}`);
      console.log('Error:', err.response?.data, '\n');
    }

    // Step 4: Test the upload route
    console.log('4. Testing POST /api/cars/upload-images (upload endpoint)...');
    try {
      const uploadRes = await axios.post(`${API_URL}/cars/upload-images`, 
        {},
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      console.log(`✓ POST /upload-images returned ${uploadRes.status}`);
      console.log('Response:', uploadRes.data);
    } catch (err) {
      console.log(`✗ POST /upload-images failed with status ${err.response?.status}`);
      console.log('Error:', err.response?.data);
    }

  } catch (err) {
    console.error('Test failed:', err.message);
  }
}

test();
