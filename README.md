# Library-management-System
A Library Management System made with the help of Node.js
# 📚 Book Review API Project

This project is part of the hands-on lab assignment.  
It provides APIs for users (general and registered) to interact with a book store and manage book reviews.

---

## 🚀 Features
- Get all books, search by ISBN, Author, Title
- View book reviews
- User registration & login
- Add/Modify/Delete book reviews (registered users only)
- Node.js client script using Axios (async/await + promises)

---

## 🛠️ Tech Stack
- **Node.js**  
- **Express.js**  
- **Axios** (for client requests)  

---

## 📌 API Endpoints

### 🔹 General Users
- `GET /books` → Get all books  
- `GET /books/isbn/:isbn` → Get book by ISBN  
- `GET /books/author/:author` → Get all books by Author  
- `GET /books/title/:title` → Get all books by Title  
- `GET /books/review/:isbn` → Get book reviews  
- `POST /register` → Register a new user  
- `POST /login` → Login as a registered user  

### 🔹 Registered Users
- `PUT /auth/review/:isbn` → Add/Modify review for a book  
- `DELETE /auth/review/:isbn` → Delete review for a book  

---

## 📂 Node.js Client (`client.js`)
This file demonstrates API usage with Axios.

- **Task 10**: Get all books (async/await)  
- **Task 11**: Search by ISBN (Promises)  
- **Task 12**: Search by Author (async/await)  
- **Task 13**: Search by Title (async/await)  

Run with:
```bash
node client.js
