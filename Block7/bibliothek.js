const express = require("express");
const session = require("express-session");

const app = express();
const port = 3000;

app.use(express.json());
app.use(
  session({
    secret: "supersecret",
    resave: false,
    saveUninitialized: false
  })
);

const LOGIN_EMAIL = "desk@library.example";
const LOGIN_PASSWORD = "m295";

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

app.post("/login", (req, res) => {
  const { email, password } = req.body || {};

  if (email !== LOGIN_EMAIL || password !== LOGIN_PASSWORD) {
    return res.sendStatus(401);
  }

  req.session.authenticated = true;
  req.session.email = email;
  return res.status(201).json({ email });
});

app.get("/verify", (req, res) => {
  if (!req.session.authenticated) return res.sendStatus(401);
  return res.status(200).json({ email: req.session.email }); 
});

app.delete("/logout", (req, res) => {
  req.session.authenticated = false;
  delete req.session.email;
  return res.sendStatus(204);
});

const requireLogin = (req, res, next) => {
  if (!req.session.authenticated) return res.sendStatus(401);
  return next();
};

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:isbn", (req, res) => {
  const book = books.find((b) => b.isbn === req.params.isbn);
  if (!book) return res.sendStatus(404);
  return res.json(book);
});

app.post("/books", (req, res) => {
  const newBook = req.body;
  if (!newBook || !newBook.isbn) return res.sendStatus(400);
  if (books.some((b) => b.isbn === newBook.isbn)) return res.sendStatus(409);

  books.push(newBook);
  return res.status(201).json(newBook);
});

app.put("/books/:isbn", (req, res) => {
  const i = books.findIndex((b) => b.isbn === req.params.isbn);
  if (i === -1) return res.sendStatus(404);

  books[i] = { ...req.body, isbn: req.params.isbn };
  return res.json(books[i]);
});

app.patch("/books/:isbn", (req, res) => {
  const i = books.findIndex((b) => b.isbn === req.params.isbn);
  if (i === -1) return res.sendStatus(404);

  books[i] = { ...books[i], ...req.body, isbn: req.params.isbn };
  return res.json(books[i]);
});

app.delete("/books/:isbn", (req, res) => {
  const i = books.findIndex((b) => b.isbn === req.params.isbn);
  if (i === -1) return res.sendStatus(404);

  books.splice(i, 1);
  return res.sendStatus(204);
});

app.use("/lends", requireLogin);

app.get("/lends", (req, res) => {
  res.json(lends);
});

app.get("/lends/:id", (req, res) => {
  const lend = lends.find((l) => l.id === req.params.id);
  if (!lend) return res.sendStatus(404);
  return res.json(lend);
});

app.post("/lends", (req, res) => {
  const { customerId, isbn } = req.body || {};

  if (!customerId || !isbn) return res.sendStatus(422);
  if (!books.some((b) => b.isbn === isbn)) return res.sendStatus(422);
  if (lends.some((l) => l.isbn === isbn && l.returnedAt === null)) return res.sendStatus(422);

  const customerOpenLends = lends.filter((l) => l.customerId === customerId && l.returnedAt === null).length;
  if (customerOpenLends >= 3) return res.sendStatus(422);

  const newLend = {
    id: String(nextLendId++),
    customerId,
    isbn,
    borrowedAt: new Date().toISOString(),
    returnedAt: null
  };

  lends.push(newLend);
  return res.status(201).json(newLend);
});

app.delete("/lends/:id", (req, res) => {
  const lend = lends.find((l) => l.id === req.params.id);
  if (!lend) return res.sendStatus(404);
  if (lend.returnedAt !== null) return res.sendStatus(409);

  lend.returnedAt = new Date().toISOString();
  return res.json(lend);
});

app.listen(port, () => {
  console.log(`BookShop API running on http://localhost:${port}`);
});
