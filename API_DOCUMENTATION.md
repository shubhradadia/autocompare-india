# AutoCompare India - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

---

## Car Endpoints

### 1. Get All Cars
**GET** `/cars`

**Query Parameters:**
- `brand` (optional): Filter by brand (e.g., "Maruti", "Hyundai")
- `fuelType` (optional): Filter by fuel type ("Petrol", "Diesel", "Electric", "Hybrid", "CNG")
- `bodyType` (optional): Filter by body type ("SUV", "Sedan", "Hatchback", "MUV", "Coupe")
- `priceMin` (optional): Minimum price in rupees
- `priceMax` (optional): Maximum price in rupees
- `search` (optional): Search by name or brand

**Example Request:**
```
GET /cars?brand=Maruti&fuelType=Petrol&priceMin=500000&priceMax=1000000
```

**Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Swift",
      "brand": "Maruti",
      "price": 499999,
      "fuelType": "Petrol",
      "transmission": "Manual",
      "mileage": "23 km/l",
      "engine": "1.2L Petrol",
      "seatingCapacity": 5,
      "bodyType": "Hatchback",
      "features": ["Power Steering", "Air Conditioning", "ABS"],
      "pros": ["Affordable", "Good Mileage"],
      "cons": ["Small Boot Space"],
      "rating": 4.2,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### 2. Get Car Details
**GET** `/cars/:id`

**Example Request:**
```
GET /cars/507f1f77bcf86cd799439011
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Swift",
    "brand": "Maruti",
    "price": 499999,
    "fuelType": "Petrol",
    "transmission": "Manual",
    "mileage": "23 km/l",
    "engine": "1.2L Petrol",
    "seatingCapacity": 5,
    "bodyType": "Hatchback",
    "features": ["Power Steering", "Air Conditioning", "ABS"],
    "pros": ["Affordable", "Good Mileage"],
    "cons": ["Small Boot Space"],
    "images": ["url1", "url2"],
    "rating": 4.2,
    "description": "A compact hatchback perfect for city driving...",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

### 3. Get All Brands
**GET** `/cars/brands`

**Response (200):**
```json
{
  "success": true,
  "data": ["Audi", "BMW", "Citroen", "Ferrari", "Honda", "Hyundai", "Jeep", "Kia", "Mahindra", "Maruti", "Mercedes", "MG", "Renault", "Skoda", "Tata", "Toyota", "Volkswagen"]
}
```

### 4. Create Car (Admin Only)
**POST** `/cars`

**Authentication Required:** Yes (Admin)

**Request Body:**
```json
{
  "name": "Swift",
  "brand": "Maruti",
  "price": 499999,
  "fuelType": "Petrol",
  "transmission": "Manual",
  "mileage": "23 km/l",
  "engine": "1.2L Petrol",
  "seatingCapacity": 5,
  "bodyType": "Hatchback",
  "features": ["Power Steering", "Air Conditioning", "ABS"],
  "pros": ["Affordable", "Good Mileage"],
  "cons": ["Small Boot Space"],
  "images": ["url1", "url2"],
  "rating": 4.2,
  "description": "A compact hatchback perfect for city driving..."
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Car created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Swift",
    "brand": "Maruti",
    ...
  }
}
```

### 5. Update Car (Admin Only)
**PUT** `/cars/:id`

**Authentication Required:** Yes (Admin)

**Request Body:** (same as Create Car, all fields optional)

**Response (200):**
```json
{
  "success": true,
  "message": "Car updated successfully",
  "data": { ... }
}
```

### 6. Delete Car (Admin Only)
**DELETE** `/cars/:id`

**Authentication Required:** Yes (Admin)

**Response (200):**
```json
{
  "success": true,
  "message": "Car deleted successfully"
}
```

---

## Comparison Endpoints

### 1. Create Comparison
**POST** `/compare`

**Authentication Required:** Yes

**Request Body:**
```json
{
  "carIds": ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012", "507f1f77bcf86cd799439013"]
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Comparison created successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439010",
    "cars": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Swift",
        "brand": "Maruti",
        "price": 499999,
        ...
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "i20",
        "brand": "Hyundai",
        "price": 599999,
        ...
      }
    ],
    "summary": {
      "bestOverall": {
        "carId": "507f1f77bcf86cd799439012",
        "reason": "Best combination of price, features, and mileage"
      },
      "bestPrice": {
        "carId": "507f1f77bcf86cd799439011",
        "price": 499999
      },
      "bestMileage": {
        "carId": "507f1f77bcf86cd799439011",
        "mileage": "23 km/l"
      },
      "bestFeatures": {
        "carId": "507f1f77bcf86cd799439012",
        "featureCount": 8
      },
      "similarities": [
        "All cars use Petrol fuel",
        "All cars have Manual transmission"
      ],
      "differences": [
        {
          "category": "Price",
          "details": "Price difference of ₹1,00,000 between cheapest and most expensive"
        },
        {
          "category": "Seating",
          "details": "Seating capacity ranges from 5 to 5 seats"
        }
      ]
    },
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### 2. Get User's Comparisons
**GET** `/compare`

**Authentication Required:** Yes

**Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [ ... ]
}
```

### 3. Get Single Comparison
**GET** `/compare/:id`

**Authentication Required:** Yes

**Response (200):**
```json
{
  "success": true,
  "data": { ... }
}
```

---

## Admin Endpoints

### 1. Get Dashboard Stats
**GET** `/admin/dashboard/stats`

**Authentication Required:** Yes (Admin only)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalUsers": 150,
      "totalCars": 45,
      "totalComparisons": 320
    },
    "popularBrands": [
      { "brand": "Maruti", "carCount": 8 },
      { "brand": "Hyundai", "carCount": 7 },
      { "brand": "Tata", "carCount": 6 }
    ],
    "mostCompared": [
      {
        "carId": "507f1f77bcf86cd799439011",
        "carName": "Swift",
        "brand": "Maruti",
        "comparisonCount": 45
      }
    ],
    "priceStats": {
      "minPrice": 300000,
      "maxPrice": 5000000,
      "avgPrice": 1500000
    },
    "fuelDistribution": [
      { "type": "Petrol", "count": 25 },
      { "type": "Diesel", "count": 15 },
      { "type": "Electric", "count": 3 },
      { "type": "Hybrid", "count": 2 }
    ]
  }
}
```

### 2. Get All Users
**GET** `/admin/users`

**Authentication Required:** Yes (Admin only)

**Response (200):**
```json
{
  "success": true,
  "count": 150,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439010",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "User",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Token is not valid"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin rights required."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Car not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

Currently no rate limiting is implemented. Consider adding in production.

## CORS

CORS is enabled for all origins. Update in production for security.

## Pagination

Currently not implemented. Can be added in future versions.

---

**API Version:** 1.0.0  
**Last Updated:** January 2024
