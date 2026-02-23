const express = require("express");
const session = require("express-session");

const app = express();

const b =12; 

app.use(express.json());
app.use(
  session({
    secret: "supersecret",
    resave: false,
    saveUninitialized: false,
  })
);

app.post("/name", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "name fehlt" });
  }

  req.session.name = name;
  return res.status(201).json({ message: "Name gespeichert", name: req.session.name });
});

app.get("/name", (req, res) => {
  if (!req.session.name) {
    return res.status(404).json({ error: "Kein Name in der Session" });
  }

  return res.json({ name: req.session.name });
});

app.delete("/name", (req, res) => {
  delete req.session.name;
  return res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server lauft auf http://localhost:${PORT}`);
});
