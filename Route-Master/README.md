# Route Master — Bookstore API

Express + MongoDB API for managing books and authors.

## Setup

```bash
npm install
```

Create a `.env` file (already included):
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/bookstore
```

```bash
npm run dev
```

## API Routes

### Authors
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/authors` | Get all authors |
| GET | `/api/authors/:id` | Get single author |
| POST | `/api/authors` | Create author |
| PUT | `/api/authors/:id` | Update author |
| DELETE | `/api/authors/:id` | Delete author |

### Books
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/books` | Get all books (supports `?genre=` and `?author=` filters) |
| GET | `/api/books/:id` | Get single book (author populated) |
| POST | `/api/books` | Create book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

## Sample Payloads

### Create Author
```json
POST /api/authors
{
  "name": "Chetan Bhagat",
  "email": "chetan@example.com",
  "bio": "Indian author and columnist",
  "nationality": "Indian"
}
```

### Create Book
```json
POST /api/books
{
  "title": "Five Point Someone",
  "author": "<author_id>",
  "genre": "Fiction",
  "price": 199,
  "stock": 50,
  "publishedYear": 2004
}
```
