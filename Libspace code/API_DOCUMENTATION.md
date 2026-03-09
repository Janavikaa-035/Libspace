# Libspace API Documentation

## Overview
Libspace is a library management API built with Node.js, Express, and MongoDB. It allows users to register, login, and manage their personal book collections.

## Base URL
```
http://localhost:5000
```

## Technologies Used
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing

---

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

The token is obtained after login and expires in 1 hour.

---

## Endpoints

### Authentication Endpoints

#### 1. Register User
**POST** `/api/authuser/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User registered successfully!"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "All details are required..." 
}
```

---

#### 2. Login User
**POST** `/api/authuser/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "msg": "Logged In Successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-03-09T10:00:00Z"
    }
  ]
}
```

---

#### 3. Logout User
**POST** `/api/authuser/logout`

Logout and blacklist the token (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "msg": "User has logged out successfully"
}
```

---

#### 4. Delete User
**DELETE** `/api/authuser/:userId`

Delete user account (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `userId` (URL param) - User ID to delete

**Response:**
```json
{
  "msg": "User deleted successfully"
}
```

---

### Book Management Endpoints

#### 5. Add Book
**POST** `/api/book/addbook`

Add a new book to user's collection (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "url": "https://example.com/gatsby.pdf"
}
```

**Response:**
```json
{
  "msg": "Book added successfully"
}
```

---

#### 6. Get All Books
**GET** `/api/book/getBooks`

Retrieve all books in user's collection (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "url": "https://example.com/gatsby.pdf",
    "user": "507f1f77bcf86cd799439011"
  }
]
```

---

#### 7. Get Book by ID
**GET** `/api/book/:bookId`

Get a specific book by ID (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `bookId` (URL param) - Book ID

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "url": "https://example.com/gatsby.pdf",
    "user": "507f1f77bcf86cd799439011"
  }
]
```

---

#### 8. Update Book
**PUT** `/api/book/:bookId`

Update book details (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parameters:**
- `bookId` (URL param) - Book ID

**Request Body:**
```json
{
  "title": "The Great Gatsby (Updated Edition)",
  "author": "F. Scott Fitzgerald",
  "url": "https://example.com/gatsby-updated.pdf"
}
```

**Response:**
```json
{
  "msg": "Data updated successfully"
}
```

---

#### 9. Delete Book
**DELETE** `/api/book/deleteBook/:bookId`

Delete a book from collection (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `bookId` (URL param) - Book ID

**Response:**
```json
{
  "msg": "Book deleted successfully"
}
```

---

## Error Codes

| Code | Meaning |
|------|---------|
| 200  | Success |
| 400  | Bad Request |
| 401  | Unauthorized |
| 403  | Forbidden |
| 404  | Not Found |

---

## Testing with Postman

1. **Import Collection**: Import the `Libspace_API.postman_collection.json` file into Postman
2. **Register First**: Create a new user account
3. **Login**: Login to get the JWT token
4. **Set Token**: The token will be automatically saved to the environment variable `authToken`
5. **Test Endpoints**: Use the collection to test all endpoints

---

## Security Features

✅ **Password Hashing** - Bcrypt with salt rounds  
✅ **JWT Authentication** - Secure token-based auth  
✅ **Token Expiration** - Tokens expire in 1 hour  
✅ **Token Blacklisting** - Logout prevents token reuse  
✅ **Environment Variables** - Sensitive data in .env file

---

## Sample Usage Flow

1. **Register User**
   ```bash
   POST /api/authuser/register
   { "name": "John", "email": "john@example.com", "password": "pass123" }
   ```

2. **Login**
   ```bash
   POST /api/authuser/login
   { "email": "john@example.com", "password": "pass123" }
   → Returns: { token: "jwt_token_here" }
   ```

3. **Add Book** (Using token from step 2)
   ```bash
   POST /api/book/addbook
   Headers: Authorization: Bearer jwt_token_here
   { "title": "1984", "author": "George Orwell", "url": "..." }
   ```

4. **Get All Books**
   ```bash
   GET /api/book/getBooks
   Headers: Authorization: Bearer jwt_token_here
   ```

---

## Database Schema

### User Schema
```
{
  name: String (required),
  email: String (required),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Book Schema
```
{
  title: String (required),
  author: String (required),
  url: String (required),
  user: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

### BlackList Schema
```
{
  token: String
}
```

---

## Troubleshooting

**Q: Getting "You're not authenticated person" error**  
A: Make sure your JWT token is valid and hasn't expired. Re-login to get a new token.

**Q: Getting "You are already logout" error**  
A: This token has been blacklisted after logout. Login again to get a fresh token.

**Q: Getting "Book not found"**  
A: Make sure the bookId exists and belongs to the logged-in user.

**Q: "MongoDB connection failed"**  
A: Ensure MongoDB is running and MONGO_URI in .env is correct.

---

## Environment Variables

Required variables in `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/libspace
SECRET_KEY=your_secret_key_here
```

---

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Ensure MongoDB is running

3. Start the server:
   ```bash
   npm start
   ```

4. The API will be available at `http://localhost:5000`

---

## Support
For issues or bugs, please check the console logs and error messages returned from the API endpoints.
