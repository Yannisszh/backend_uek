const express = require("express")
const port = 3000;

const app = express();


app.get("/",(request,response) => {
    response.send("Das sind die Wetter Daten:")
});

app.listen(port, () => {
    console.log(`Hello World app listening on port ${port}`);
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

