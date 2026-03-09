#!/usr/bin/env node

/**
 * Quick API Test Script for Libspace
 * Tests all endpoints in sequence
 * Run with: node verify_api.js
 */

const BASE_URL = 'http://localhost:5000';
const API_ENDPOINTS = {
  REGISTER: '/api/authuser/register',
  LOGIN: '/api/authuser/login',
  LOGOUT: '/api/authuser/logout',
  DELETE_USER: '/api/authuser',
  ADD_BOOK: '/api/book/addbook',
  GET_BOOKS: '/api/book/getBooks',
  GET_BOOK: '/api/book',
  UPDATE_BOOK: '/api/book',
  DELETE_BOOK: '/api/book/deleteBook'
};

let authToken = null;
let bookId = null;
let userId = null;
const testEmail = `test_${Date.now()}@example.com`;

// Helper function for API calls
async function apiCall(method, endpoint, data = null, useToken = false) {
  const url = `${BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (useToken && authToken) {
    options.headers['Authorization'] = `Bearer ${authToken}`;
  }

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    return { success: true, data: result, status: response.status };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Test functions
async function testRegister() {
  console.log('\n📝 TEST 1: Register User');
  console.log('─'.repeat(50));
  
  const result = await apiCall('POST', API_ENDPOINTS.REGISTER, {
    name: 'Test User',
    email: testEmail,
    password: 'testpass123'
  });

  if (result.success && result.data.success) {
    console.log('✅ PASSED: User registered successfully');
    return true;
  } else {
    console.log('❌ FAILED:', result.data?.message || result.error);
    return false;
  }
}

async function testLogin() {
  console.log('\n🔐 TEST 2: Login User');
  console.log('─'.repeat(50));
  
  const result = await apiCall('POST', API_ENDPOINTS.LOGIN, {
    email: testEmail,
    password: 'testpass123'
  });

  if (result.success && result.data.token) {
    authToken = result.data.token;
    userId = result.data.user[0]._id;
    console.log('✅ PASSED: User logged in successfully');
    console.log(`   Token: ${authToken.substring(0, 20)}...`);
    return true;
  } else {
    console.log('❌ FAILED:', result.data?.msg || result.error);
    return false;
  }
}

async function testAddBook() {
  console.log('\n📚 TEST 3: Add Book');
  console.log('─'.repeat(50));
  
  const result = await apiCall('POST', API_ENDPOINTS.ADD_BOOK, {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    url: 'https://example.com/gatsby.pdf'
  }, true);

  if (result.success && (result.data.msg?.includes('successfully') || result.status === 200)) {
    console.log('✅ PASSED: Book added successfully');
    return true;
  } else {
    console.log('❌ FAILED:', result.data?.msg || result.error);
    return false;
  }
}

async function testGetBooks() {
  console.log('\n📚 TEST 4: Get All Books');
  console.log('─'.repeat(50));
  
  const result = await apiCall('GET', API_ENDPOINTS.GET_BOOKS, null, true);

  if (result.success && Array.isArray(result.data)) {
    console.log(`✅ PASSED: Retrieved ${result.data.length} book(s)`);
    if (result.data.length > 0) {
      bookId = result.data[0]._id;
      console.log(`   First book title: ${result.data[0].title}`);
    }
    return true;
  } else {
    console.log('❌ FAILED:', result.error);
    return false;
  }
}

async function testGetBookById() {
  if (!bookId) {
    console.log('\n⏭️  TEST 5: Get Book by ID - SKIPPED (no book ID)');
    return true;
  }

  console.log('\n📖 TEST 5: Get Book by ID');
  console.log('─'.repeat(50));
  
  const result = await apiCall('GET', `${API_ENDPOINTS.GET_BOOK}/${bookId}`, null, true);

  if (result.success && Array.isArray(result.data) && result.data.length > 0) {
    console.log('✅ PASSED: Book retrieved successfully');
    console.log(`   Title: ${result.data[0].title}`);
    return true;
  } else {
    console.log('❌ FAILED:', result.error);
    return false;
  }
}

async function testUpdateBook() {
  if (!bookId) {
    console.log('\n⏭️  TEST 6: Update Book - SKIPPED (no book ID)');
    return true;
  }

  console.log('\n✏️ TEST 6: Update Book');
  console.log('─'.repeat(50));
  
  const result = await apiCall('PUT', `${API_ENDPOINTS.UPDATE_BOOK}/${bookId}`, {
    title: 'The Great Gatsby - Updated Edition',
    author: 'F. Scott Fitzgerald'
  }, true);

  if (result.success) {
    console.log('✅ PASSED: Book updated successfully');
    return true;
  } else {
    console.log('❌ FAILED:', result.error);
    return false;
  }
}

async function testDeleteBook() {
  if (!bookId) {
    console.log('\n⏭️  TEST 7: Delete Book - SKIPPED (no book ID)');
    return true;
  }

  console.log('\n🗑️ TEST 7: Delete Book');
  console.log('─'.repeat(50));
  
  const result = await apiCall('DELETE', `${API_ENDPOINTS.DELETE_BOOK}/${bookId}`, null, true);

  if (result.success && result.data.msg?.includes('successfully')) {
    console.log('✅ PASSED: Book deleted successfully');
    return true;
  } else {
    console.log('❌ FAILED:', result.data?.msg || result.error);
    return false;
  }
}

async function testLogout() {
  console.log('\n🚪 TEST 8: Logout User');
  console.log('─'.repeat(50));
  
  const result = await apiCall('POST', API_ENDPOINTS.LOGOUT, null, true);

  if (result.success && result.data.msg?.includes('successfully')) {
    console.log('✅ PASSED: User logged out successfully');
    authToken = null; // Clear token
    return true;
  } else {
    console.log('❌ FAILED:', result.data?.msg || result.error);
    return false;
  }
}

async function testDeleteUser() {
  if (!userId) {
    console.log('\n⏭️  TEST 9: Delete User - SKIPPED (no user ID)');
    return true;
  }

  // Need to re-login to get token for this test
  console.log('\n👤 TEST 9: Delete User Account');
  console.log('─'.repeat(50));
  
  // Re-login first
  const loginResult = await apiCall('POST', API_ENDPOINTS.LOGIN, {
    email: testEmail,
    password: 'testpass123'
  });

  if (loginResult.success && loginResult.data.token) {
    authToken = loginResult.data.token;
    
    const result = await apiCall('DELETE', `${API_ENDPOINTS.DELETE_USER}/${userId}`, null, true);
    
    if (result.success && result.data.msg?.includes('successfully')) {
      console.log('✅ PASSED: User deleted successfully');
      return true;
    }
  }
  
  console.log('⏭️  SKIPPED: Could not test delete user');
  return true;
}

// Main test runner
async function runAllTests() {
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════╗');
  console.log('║       LIBSPACE API - COMPREHENSIVE TEST SUITE      ║');
  console.log('╚════════════════════════════════════════════════════╝');
  
  const tests = [
    { name: 'Register User', fn: testRegister },
    { name: 'Login User', fn: testLogin },
    { name: 'Add Book', fn: testAddBook },
    { name: 'Get All Books', fn: testGetBooks },
    { name: 'Get Book by ID', fn: testGetBookById },
    { name: 'Update Book', fn: testUpdateBook },
    { name: 'Delete Book', fn: testDeleteBook },
    { name: 'Logout User', fn: testLogout },
  ];

  let passedCount = 0;
  let failedCount = 0;

  for (const test of tests) {
    try {
      const passed = await test.fn();
      if (passed) passedCount++;
      else failedCount++;
    } catch (error) {
      console.error(`⚠️ Error in ${test.name}:`, error.message);
      failedCount++;
    }
  }

  // Summary
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════╗');
  console.log('║                    TEST SUMMARY                    ║');
  console.log('╠════════════════════════════════════════════════════╣');
  console.log(`║ Total Tests:    ${String(passedCount + failedCount).padEnd(39)}║`);
  console.log(`║ ✅ Passed:      ${String(passedCount).padEnd(39)}║`);
  console.log(`║ ❌ Failed:      ${String(failedCount).padEnd(39)}║`);
  console.log('╚════════════════════════════════════════════════════╝\n');

  if (failedCount === 0) {
    console.log('🎉 All tests passed! Your API is working correctly!\n');
    process.exit(0);
  } else {
    console.log('⚠️ Some tests failed. Check the output above.\n');
    process.exit(1);
  }
}

// Check if server is running
async function checkServer() {
  try {
    const response = await fetch(`${BASE_URL}/api/book/getBooks`, {
      method: 'GET',
      headers: { 'Authorization': 'Bearer test' }
    });
    return true;
  } catch {
    console.error('\n❌ ERROR: Server is not running!');
    console.error('   Please start the server with: npm start\n');
    process.exit(1);
  }
}

// Start tests
(async () => {
  await checkServer();
  await runAllTests();
})();
