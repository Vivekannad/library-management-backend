# 📚 Library Management System

A RESTful backend API for managing a library — built with Node.js, Express, and MongoDB. Supports member and admin roles with full book borrowing, returning, and fine calculation workflows.

---

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — MongoDB with Mongoose
- **Authentication** — JWT

---

## Features

- JWT-based auth with role-based access control (member / admin)
- Book catalog with author and genre associations
- Borrow and return workflow with available copy tracking
- Automatic fine calculation for overdue returns (₨50/day)
- Book search by title
- Full borrow history per user

---

## Project Structure

```
src/
├── controllers/
│   ├── bookController.js       # getAllBooks, getBook, searchBooks
│   ├── memberController.js     # borrowBook, returnBook, getMyBorrows, getMyFines
│   └── adminController.js      # getUsers, deleteUser, addBook, deleteBook
|   └── userController.js       # loginUsers
├── models/
│   ├── Book.js
│   ├── User.js
│   └── Borrow.js
|   └── Author.js
|   └── Genre.js
├── routes/
│   ├── memberRoute.js
│   └── adminRoute.js
|   └── userRoute.js
├── middleware/
│   ├── authMiddleware.js         # verifies JWT, attaches req.user
│   └── restrictToMiddleware.js           # role-based access control
├── utils/
│   └── calculateFine.js        # fine calculation logic
|   └── token.js                # token generation
└── app.js
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/library-management-system.git
cd library-management-system

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/library
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs at `http://localhost:3000`

---

## API Overview

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/register` | Public | Register a new user |
| POST | `/auth/login` | Public | Login and receive JWT |

### Books
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/books` | Member, Admin | Get all books |
| GET | `/books/search?query=` | Member, Admin | Search books by title |
| GET | `/books/:id` | Member, Admin | Get a single book |

### Member
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/member/books/:id/borrow` | Member | Borrow a book |
| POST | `/member/books/:id/return` | Member | Return a book |
| GET | `/member/borrows` | Member | View borrow history |
| GET | `/member/fines` | Member | View fines |

### Admin
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/admin/users` | Admin | Get all users |
| DELETE | `/admin/users/:id` | Admin | Delete a user |
| POST | `/admin/books` | Admin | Add a new book |
| DELETE | `/admin/books/:id` | Admin | Delete a book |

---

## How Fines Work

Books are due 14 days after borrowing. A fine of **₨50 per day** is charged for each overdue day, calculated at the time of return.

```
Fine = overdue days × ₨50
```

## Future Improvements

### 1. Reservations
Allow members to reserve a book that is currently unavailable. When all copies are borrowed, a member can join a waiting queue. Once a copy is returned, the first member in the queue gets notified and has a set window to borrow it before it moves to the next person.

### 2. Fine Payment Tracking
Currently, fines are calculated and stored but not marked as paid. A payment workflow would allow members to pay outstanding fines and enable admins to verify them, with a "paid" status recorded on each borrow record.

### 3. Email Notifications
Send automated emails for:
- Due date reminders (e.g., 2 days before)
- Overdue alerts
- Reservation availability notifications

### 4. Pagination
Add pagination to `getAllBooks` and `getMyBorrows` endpoints to efficiently handle large datasets instead of returning everything at once.

### 5. Refresh Tokens
Extend the authentication system with refresh tokens so users remain logged in without re-entering credentials, while keeping access tokens short-lived for better security.

### 6. Rating & Reviews
Allow members to rate and review books they have borrowed, with admin moderation support.

---

## Developed By
Vivek Anand