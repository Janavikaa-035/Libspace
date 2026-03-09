# Libspace - Library Management API

> **Libspace** is a comprehensive backend API for managing a digital library. It features secure user authentication with JWT tokens, role-based access control, and full CRUD operations for book management. Built with Node.js, Express, and MongoDB following RESTful principles.

## 🚀 Key Features

✅ **User Authentication**
- Secure user registration with password hashing (bcrypt)
- Login with JWT token generation
- Token expiration (1 hour)
- Logout with token blacklisting
- User account deletion

✅ **Book Management**
- Add books to personal library
- View all books in collection
- Get specific book details
- Update book information
- Delete books from collection

✅ **Security**
- JWT-based authentication
- Bcrypt password hashing
- Token blacklisting on logout
- Protected endpoints with middleware
- Environment variable configuration

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB |
| **Authentication** | JWT + Bcrypt |
| **ORM** | Mongoose |
| **Dev Tool** | Nodemon |

---

## 📋 Prerequisites

Before starting, ensure you have:

- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **MongoDB** running locally OR MongoDB Atlas account ([Sign up](https://www.mongodb.com/cloud/atlas))
- **Postman** for API testing ([Download](https://www.postman.com/))

---

## 💻 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file:

```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/libspace
SECRET_KEY=your_secret_key_here
```

Or copy from template:
```bash
cp .env.example .env
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas:**
- Update `MONGO_URI` in `.env` with your connection string

### 4. Run the Server

```bash
npm start
```

You should see:
```
Our server is working at PORT :5000
Connected to mongodb
```

---

## 📚 API Documentation

Complete API documentation is available in [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

### Quick Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| **POST** | `/api/authuser/register` | Create new user account |
| **POST** | `/api/authuser/login` | Login & get JWT token |
| **POST** | `/api/authuser/logout` | Logout & blacklist token |
| **DELETE** | `/api/authuser/:userId` | Delete user account |
| **POST** | `/api/book/addbook` | Add book to library |
| **GET** | `/api/book/getBooks` | Get all user's books |
| **GET** | `/api/book/:bookId` | Get specific book |
| **PUT** | `/api/book/:bookId` | Update book details |
| **DELETE** | `/api/book/deleteBook/:bookId` | Delete book |

---

## 🧪 Testing

### Option 1: Postman (Recommended)
1. Import `Libspace_API.postman_collection.json` into Postman
2. Follow the test sequence: Register → Login → Add Book → Get Books → Logout

### Option 2: CURL
See [TEST_GUIDE.md](TEST_GUIDE.md) for curl command examples

### Option 3: Node.js Script
Create `test.js` from [TEST_GUIDE.md](TEST_GUIDE.md) examples:
```bash
node test.js
```

---

## 📁 Project Structure

```
Libspace code/
├── index.js                           # Entry point
├── package.json                       # Dependencies
├── .env                               # Environment variables
├── .env.example                       # Env template
├── API_DOCUMENTATION.md               # Full API docs
├── TEST_GUIDE.md                      # Testing guide
├── Libspace_API.postman_collection.json # Postman collection
├── Config/
│   └── db.js                          # MongoDB connection
├── controller/
│   ├── authController.js              # Auth logic
│   └── bookController.js              # Book logic
├── middlewares/
│   └── verify_token.js                # JWT verification
├── models/
│   ├── user.model.js                  # User schema
│   ├── book.model.js                  # Book schema
│   └── blackListerToken.js            # Blacklist schema
└── routes/
    ├── user.route.js                  # Auth routes
    └── book.route.js                  # Book routes
```

---

## 🔐 Authentication Flow

```
1. User Registers → Password hashed with bcrypt
2. User Logins   → Password verified, JWT token issued
3. API Request   → Bearer token included in Authorization header
4. Middleware    → Token verified, user data added to request
5. User Logouts  → Token added to blacklist
```

---

## 📝 Sample Workflow

### 1. Register User
```bash
curl -X POST http://localhost:5000/api/authuser/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"pass123"}'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/authuser/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```
Response includes JWT token

### 3. Add Book (with token)
```bash
curl -X POST http://localhost:5000/api/book/addbook \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","url":"https://..."}'
```

See [TEST_GUIDE.md](TEST_GUIDE.md) for more examples.

---

## ⚙️ Configuration

### Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection | mongodb://localhost:27017/libspace |
| `SECRET_KEY` | JWT signing key | your_secret_key |

**For Production:**
- Use strong SECRET_KEY (32+ characters)
- Use MongoDB Atlas instead of local
- Enable HTTPS
- Set appropriate CORS

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Ensure MongoDB is running (`mongod`) |
| Port 5000 in use | Change PORT in .env or kill process using port |
| Token expired | Login again to get new token |
| Module not found | Run `npm install` |
| Invalid credentials | Check .env values match actual setup |

See [TEST_GUIDE.md](TEST_GUIDE.md) for more issues.

---

## 📚 Learning Resources

- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Introduction](https://jwt.io/introduction)
- [Bcrypt Security](https://www.npmjs.com/package/bcrypt)
- [REST API Best Practices](https://restfulapi.net/)

---

## 📄 License

This project is licensed under the ISC License - see package.json for details.

---

## 👨‍💻 Author

Created as a learning project for Node.js backend development.

---

## ✅ Checklist for Full Setup

- [x] Node.js installed
- [ ] Clone/download project
- [ ] Run `npm install`
- [ ] Create `.env` file
- [ ] Start MongoDB
- [ ] Run `npm start`
- [ ] Import Postman collection
- [ ] Test all endpoints
- [ ] Read API_DOCUMENTATION.md
- [ ] Explore the codebase

---

## 🤝 Support

Having issues? Check:
1. [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - Complete API reference
2. [TEST_GUIDE.md](TEST_GUIDE.md) - Testing instructions
3. Console logs in terminal for error details
4. MongoDB connection status

---

**Enjoy building with Libspace!** 🎉
    - Add the following variables :
      ```
      MONGO_URI=your_database_url
      PORT = Your server port
      SECRET_KEY= For JWT
      ```

4.  **Run the application**

npm run start or node index.js

```

```
