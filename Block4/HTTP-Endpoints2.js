const express = require("express")
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const app = express();

const url = "https://app-prod-ws.meteoswiss-app.ch/v1/plzDetail?plz=818000";

const names = [
  "Luca", "Mia", "Noah", "Emma", "Leon", "Sofia", "Elias", "Lina", "Jonas", "Nora",
  "Ben", "Lea", "Finn", "Laura", "Tim", "Sarah", "Jan", "Anna", "David", "Elin"
];

let me = {
    vorname: "Yannis",
    Nachname: "Fritsche",
    alter: 17,
    wohnort: "Zürich",
    augenfarbe: "blau"
};
app.get("/",(request,response) => {
    response.send("Das sind die Wetter Daten:")
});

app.get("/zli", (request, response) => {
  response.redirect("https://www.zli.ch");
});

app.get("/secret2", (request, response) => {
  const auth = request.get("Authorization");

  if (auth === "Basic aGFja2VyOjEyMzQ=") {
    return response.sendStatus(200);
  }

  response.sendStatus(401);
});

app.get("/chuck", async (request, response) => {
  try {
    const apiResponse = await fetch("https://api.chucknorris.io/jokes/random");
    const data = await apiResponse.json();

    const name = request.query.name || "Chuck Norris";
    const joke = data.value.replace(/Chuck Norris/g, name);

    response.send(joke);
  } catch (error) {
    response.status(500).send("Fehler beim Laden des Witzes");
  }
});

app.get("/me", (request, response) => {
  response.json(me);
});

app.patch("/me", (request, response) => {
  Object.assign(me, request.body); 
  response.json(me);
});

app.use(express.urlencoded({ extended: true }));

app.get("/now", (request, response) => {
  response.send(new Date().toString());
});

app.get("/names", (request, response) => {
  response.json(names);
});

app.post("/names", (request, response) => {
  const name = request.body.name;
  if (!name) return response.status(400).send("name fehlt");

  names.push(name);
  response.send("ok");
});

app.delete("/names", (request, response) => {
  const name = request.body.name;
  if (!name) return response.status(400).send("name fehlt");

  const index = names.indexOf(name);
  if (index === -1) return response.status(404).send("name nicht gefunden");

  names.splice(index, 1);
  response.send("gelöscht");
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

