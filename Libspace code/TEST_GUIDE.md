// TEST_GUIDE.md
// How to test all Libspace API endpoints

## MANUAL TESTING WITH CURL

### 1. Register User
```bash
curl -X POST http://localhost:5000/api/authuser/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"pass123"}'
```

### 2. Login User (get token)
```bash
curl -X POST http://localhost:5000/api/authuser/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"pass123"}'
```
**Save the token from response as TOKEN variable:**
```bash
TOKEN="your_token_here"
```

### 3. Add Book
```bash
curl -X POST http://localhost:5000/api/book/addbook \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","url":"https://example.com/1984.pdf"}'
```

### 4. Get All Books
```bash
curl -X GET http://localhost:5000/api/book/getBooks \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Get Specific Book (replace BOOK_ID)
```bash
curl -X GET http://localhost:5000/api/book/BOOK_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 6. Update Book (replace BOOK_ID)
```bash
curl -X PUT http://localhost:5000/api/book/BOOK_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"1984 - Updated","author":"George Orwell"}'
```

### 7. Delete Book (replace BOOK_ID)
```bash
curl -X DELETE http://localhost:5000/api/book/deleteBook/BOOK_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 8. Logout
```bash
curl -X POST http://localhost:5000/api/authuser/logout \
  -H "Authorization: Bearer $TOKEN"
```

### 9. Delete User (replace USER_ID)
```bash
curl -X DELETE http://localhost:5000/api/authuser/USER_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## TESTING WITH POSTMAN

1. Download Postman from https://www.postman.com/downloads/

2. Import the collection:
   - Open Postman
   - Click "Import"
   - Choose "Libspace_API.postman_collection.json"

3. Testing Flow:
   - Register User → Login → Add Book → Get Books → Update Book → Delete Book → Logout

4. The token will automatically be saved to the {{authToken}} environment variable after login

---

## TESTING WITH JAVASCRIPT/NODE

Create a file `test.js` in your project:

```javascript
const BASE_URL = 'http://localhost:5000';

// Helper function for API calls
async function apiCall(method, endpoint, data = null, token = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: data ? JSON.stringify(data) : null
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const result = await response.json();
    console.log(`✓ ${method} ${endpoint}:`, result);
    return result;
  } catch (error) {
    console.error(`✗ ${method} ${endpoint}:`, error.message);
    return null;
  }
}

// Test sequence
async function runTests() {
  console.log('🚀 Starting Libspace API Tests...\n');

  // 1. Register
  console.log('📝 Test 1: Register User');
  const registerRes = await apiCall('POST', '/api/authuser/register', {
    name: 'Test User',
    email: 'test@example.com',
    password: 'testpass123'
  });

  // 2. Login
  console.log('\n🔐 Test 2: Login User');
  const loginRes = await apiCall('POST', '/api/authuser/login', {
    email: 'test@example.com',
    password: 'testpass123'
  });
  const token = loginRes?.token;

  if (!token) {
    console.error('❌ Failed to get token, stopping tests');
    return;
  }

  // 3. Add Book
  console.log('\n📚 Test 3: Add Book');
  const addBookRes = await apiCall('POST', '/api/book/addbook', {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    url: 'https://example.com/tkam.pdf'
  }, token);

  // 4. Get All Books
  console.log('\n📚 Test 4: Get All Books');
  const booksRes = await apiCall('GET', '/api/book/getBooks', null, token);
  const bookId = booksRes?.[0]?._id;

  // 5. Get Specific Book
  if (bookId) {
    console.log('\n📖 Test 5: Get Book by ID');
    await apiCall('GET', `/api/book/${bookId}`, null, token);
  }

  // 6. Update Book
  if (bookId) {
    console.log('\n✏️ Test 6: Update Book');
    await apiCall('PUT', `/api/book/${bookId}`, {
      title: 'To Kill a Mockingbird - Updated',
      author: 'Harper Lee'
    }, token);
  }

  // 7. Delete Book
  if (bookId) {
    console.log('\n🗑️ Test 7: Delete Book');
    await apiCall('DELETE', `/api/book/deleteBook/${bookId}`, null, token);
  }

  // 8. Logout
  console.log('\n🚪 Test 8: Logout');
  await apiCall('POST', '/api/authuser/logout', null, token);

  console.log('\n✅ All tests completed!');
}

// Run tests
runTests();
```

**Run with:**
```bash
node test.js
```

---

## EXPECTED SUCCESS RESPONSES

### Register
```json
{"success": true, "message": "User registered successfully!"}
```

### Login
```json
{
  "msg": "Logged In Successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": [...]
}
```

### Add Book
```json
{"msg": "Book added successfully"}
```

### Get Books
```json
[
  {
    "_id": "...",
    "title": "1984",
    "author": "George Orwell",
    "url": "...",
    "user": "..."
  }
]
```

### Update Book
```json
"Data updated successfully"
```

### Delete Book
```json
{"msg": "Book deleted successfully"}
```

### Logout
```json
{"msg": "User has logged out successfully"}
```

---

## COMMON ISSUES & FIXES

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` |
| "Connected to MongoDB" | MongoDB is working ✓ |
| "MongoDB connection error" | Check if MongoDB daemon is running |
| "All details are required" | Pass all required fields (name, email, password) |
| "Account already exists" | Use a different email or login instead |
| "Not authenticated person" | Token missing or expired, login again |
| "Book not found" | Make sure book ID is correct and belongs to your user |

---

## QUICK TEST CHECKLIST

- [ ] Server running (`npm start`)
- [ ] MongoDB connected
- [ ] Can register new user
- [ ] Can login and receive token
- [ ] Can add book with valid token
- [ ] Can get all books
- [ ] Can get specific book by ID
- [ ] Can update book
- [ ] Can delete book
- [ ] Can logout
- [ ] Logging back in works after logout
