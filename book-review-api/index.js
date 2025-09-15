const express = require("express");
const bodyParser = require("body-parser");
const app = express();
app.use(bodyParser.json());

// ---------------------
// Sample Book Data
// ---------------------
let books = {
  "1234567890": {
    title: "Harry Potter",
    author: "J.K. Rowling",
    reviews: {}
  },
  "0987654321": {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    reviews: {}
  }
};

let users = {}; // { username: password }

// ---------------------
// Middleware
// ---------------------
function authenticate(req, res, next) {
  const { username, password } = req.headers;
  if (users[username] && users[username] === password) {
    req.username = username;
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

// ---------------------
// General User Routes
// ---------------------

// Task 1: Get the book list
app.get("/books", (req, res) => {
  res.json(books);
});

// Task 2: Get books based on ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  res.json(books[isbn] || { message: "Book not found" });
});

// Task 3: Get all books by Author
app.get("/books/author/:author", (req, res) => {
  const author = req.params.author;
  const result = Object.values(books).filter(b => b.author === author);
  res.json(result.length ? result : { message: "No books by this author" });
});

// Task 4: Get all books by Title
app.get("/books/title/:title", (req, res) => {
  const title = req.params.title;
  const result = Object.values(books).filter(b => b.title === title);
  res.json(result.length ? result : { message: "No books with this title" });
});

// Task 5: Get book Review
app.get("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  res.json(books[isbn] ? books[isbn].reviews : { message: "Book not found" });
});

// Task 6: Register New user
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (users[username]) {
    res.json({ message: "User already exists" });
  } else {
    users[username] = password;
    res.json({ message: "User registered successfully" });
  }
});

// Task 7: Login as Registered user
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (users[username] && users[username] === password) {
    res.json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

// ---------------------
// Registered User Routes
// ---------------------

// Task 8: Add/Modify a book review
app.put("/auth/review/:isbn", authenticate, (req, res) => {
  const isbn = req.params.isbn;
  const review = req.body.review;
  if (books[isbn]) {
    books[isbn].reviews[req.username] = review;
    res.json({ message: "Review added/modified", reviews: books[isbn].reviews });
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 9: Delete book review added by user
app.delete("/auth/review/:isbn", authenticate, (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn] && books[isbn].reviews[req.username]) {
    delete books[isbn].reviews[req.username];
    res.json({ message: "Review deleted", reviews: books[isbn].reviews });
  } else {
    res.status(404).json({ message: "Review not found" });
  }
});

// ---------------------
// Start Server
// ---------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
