const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

const books = [
  { isbn: "9780132350884", title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { isbn: "9780201616224", title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999 },
  { isbn: "9780131103627", title: "The C Programming Language", author: "Kernighan & Ritchie", year: 1988 },
  { isbn: "9780596007126", title: "Head First Design Patterns", author: "Eric Freeman", year: 2004 },
  { isbn: "9780134494166", title: "Clean Architecture", author: "Robert C. Martin", year: 2017 },
  { isbn: "9781491950296", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", year: 2017 },
  { isbn: "9780134685991", title: "Effective Java", author: "Joshua Bloch", year: 2018 },
  { isbn: "9781492078005", title: "Learning React", author: "Alex Banks", year: 2020 },
  { isbn: "9781593279509", title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: 2018 },
  { isbn: "9781617296086", title: "Grokking Algorithms", author: "Aditya Bhargava", year: 2016 }
];

const lends = [];
let nextLendId = 1;

function isMissing(value) {
  return value === undefined || value === null || String(value).trim() === "";
}

app.get("/books", (request, response) => {
  response.json(books);
});

app.get("/books/:isbn", (request, response) => {
  const book = books.find((b) => b.isbn === request.params.isbn);
  if (!book) return response.status(404).json({ error: "Book not found" });

  response.json(book);
});

app.post("/books", (request, response) => {
  const newBook = request.body;
  if (!newBook || !newBook.isbn) {
    return response.status(400).json({ error: "isbn is required" });
  }

  const exists = books.some((b) => b.isbn === newBook.isbn);
  if (exists) return response.status(409).json({ error: "Book already exists" });

  books.push(newBook);
  response.status(201).json(newBook);
});

app.put("/books/:isbn", (request, response) => {
  const index = books.findIndex((b) => b.isbn === request.params.isbn);
  if (index === -1) return response.status(404).json({ error: "Book not found" });

  const updatedBook = { ...request.body, isbn: request.params.isbn };
  books[index] = updatedBook;
  response.json(updatedBook);
});

app.patch("/books/:isbn", (request, response) => {
  const index = books.findIndex((b) => b.isbn === request.params.isbn);
  if (index === -1) return response.status(404).json({ error: "Book not found" });

  books[index] = { ...books[index], ...request.body, isbn: request.params.isbn };
  response.json(books[index]);
});

app.delete("/books/:isbn", (request, response) => {
  const index = books.findIndex((b) => b.isbn === request.params.isbn);
  if (index === -1) return response.status(404).json({ error: "Book not found" });

  books.splice(index, 1);
  response.sendStatus(204);
});

app.get("/lends", (request, response) => {
  response.json(lends);
});

app.get("/lends/:id", (request, response) => {
  const lend = lends.find((l) => l.id === request.params.id);
  if (!lend) return response.status(404).json({ error: "Lend not found" });

  response.json(lend);
});

app.post("/lends", (request, response) => {
  const { customerId, isbn } = request.body;

  if (isMissing(customerId) || isMissing(isbn)) {
    return response.status(422).json({ error: "customerId and isbn are required" });
  }

  const bookExists = books.some((b) => b.isbn === isbn);
  if (!bookExists) {
    return response.status(422).json({ error: "Book does not exist" });
  }

  const bookAlreadyBorrowed = lends.some((l) => l.isbn === isbn && l.returnedAt === null);
  if (bookAlreadyBorrowed) {
    return response.status(422).json({ error: "Book is already borrowed" });
  }

  const openLendsForCustomer = lends.filter((l) => l.customerId === customerId && l.returnedAt === null).length;
  if (openLendsForCustomer >= 3) {
    return response.status(422).json({ error: "Customer already has 3 open lends" });
  }

  const newLend = {
    id: String(nextLendId++),
    customerId,
    isbn,
    borrowedAt: new Date().toISOString(),
    returnedAt: null
  };

  lends.push(newLend);
  response.status(201).json(newLend);
});

app.delete("/lends/:id", (request, response) => {
  const lend = lends.find((l) => l.id === request.params.id);
  if (!lend) return response.status(404).json({ error: "Lend not found" });

  if (lend.returnedAt !== null) {
    return response.status(409).json({ error: "Lend is already returned" });
  }

  lend.returnedAt = new Date().toISOString();
  response.json(lend);
});

app.listen(port, () => {
  console.log(`BookShop API running on http://localhost:${port}`);
});
