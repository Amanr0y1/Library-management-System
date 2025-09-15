const axios = require("axios");

const BASE_URL = "http://localhost:5000";

// ---------------------
// Task 10: Get all books (async/await)
// ---------------------
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}/books`);
    console.log("Task 10 - All Books:");
    console.log(response.data);
  } catch (err) {
    console.error("Error Task 10:", err.message);
  }
}

// ---------------------
// Task 11: Search by ISBN (Promises)
// ---------------------
function getBookByISBN(isbn) {
  axios
    .get(`${BASE_URL}/books/isbn/${isbn}`)
    .then(response => {
      console.log(`Task 11 - Book with ISBN ${isbn}:`);
      console.log(response.data);
    })
    .catch(err => {
      console.error("Error Task 11:", err.message);
    });
}

// ---------------------
// Task 12: Search by Author (async/await)
// ---------------------
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/books/author/${author}`);
    console.log(`Task 12 - Books by Author "${author}":`);
    console.log(response.data);
  } catch (err) {
    console.error("Error Task 12:", err.message);
  }
}

// ---------------------
// Task 13: Search by Title (async/await)
// ---------------------
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/books/title/${title}`);
    console.log(`Task 13 - Books with Title "${title}":`);
    console.log(response.data);
  } catch (err) {
    console.error("Error Task 13:", err.message);
  }
}

// ---------------------
// Run all tasks
// ---------------------
(async () => {
  await getAllBooks();                     // Task 10
  getBookByISBN("1234567890");             // Task 11
  await getBooksByAuthor("J.K. Rowling");  // Task 12
  await getBooksByTitle("Harry Potter");   // Task 13
})();
