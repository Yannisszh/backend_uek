const express = require("express")
const port = 3000;

const app = express();

const url = "https://app-prod-ws.meteoswiss-app.ch/v1/plzDetail?plz=818000";

const names = [
  "Luca", "Mia", "Noah", "Emma", "Leon", "Sofia", "Elias", "Lina", "Jonas", "Nora",
  "Ben", "Lea", "Finn", "Laura", "Tim", "Sarah", "Jan", "Anna", "David", "Elin"
];

app.get("/",(request,response) => {
    response.send("Das sind die Wetter Daten:")
});

app.get("/now", (request, response) => {
  response.send(new Date().toString());
});

app.get("/zli", (request, response) => {
  response.redirect("https://www.zli.ch");
});

app.get("/name", (request, response) => {
  const randomName = names[Math.floor(Math.random() * names.length)];
  response.send(randomName);
});

app.get("/teapot", (request, response) => {
  response.status(418).send("Teapot");
});

app.listen(port, () => {
    console.log(`Hello World app listening on port ${port}`);
}); 

app.get("/user-agent", (request, response) => {
  const userAgent = request.get("User-Agent");
  response.send(userAgent);
});

app.get("/me", (request,response) => {
   response.json({
    vorname: "Yannis",
    Nachname: "Fritsche",
    alter: 17,
    wohnort: "Zürich",
    augenfarbe: "blau"
   });
  });

async function getTemperatureForPlz(url){
  try {
    const response = await fetch(url)
    if (!response.ok) {
      console.error("Fehler:", response.status)
      return null;
    } else {
      const data = await response.json()
      return data.currentWeather.temperature;
    }
  } catch(error) {
    console.error("Netzwerkfehler:", error)
    return null;
  }
}

app.get("/weather/:plz", async (request, response) => {
  const plz = request.params.plz.slice(0, 4) + "00";
  const apiUrl = `https://app-prod-ws.meteoswiss-app.ch/v1/plzDetail?plz=${plz}`;
  let temperature = await getTemperatureForPlz(apiUrl);
  response.send("Temperature: " + temperature);
});

