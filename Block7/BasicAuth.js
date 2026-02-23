const express = require("express");
const app = express();

const validAuth = "Basic " + Buffer.from("zli:zli1234").toString("base64");

app.get("/public", (req, res) => {
  res.send("public ok");
});

app.get("/private", (req, res) => {
  if (req.headers.authorization === validAuth) {
    return res.send("Username and password are correct");
  }

  res.set("WWW-Authenticate", 'Basic realm="Restricted Area"');
  res.status(401).send("Unauthorized");
});

app.listen(3000, () => {
  console.log("Server läuft auf http://localhost:3000");
});