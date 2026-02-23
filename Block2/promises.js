const fs = require('fs');

function leseDateiInhalt(filepath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filepath, 'utf8', (err, data) => {
      if (err) return reject(err);
      resolve(data);
    });
  });
}

leseDateiInhalt("test.txt")
  .then(inhalt => {
    console.log("Dateiinhalt:", inhalt);
  })
  .catch(error => {
    console.error("Fehler beim Lesen der Datei:", error);
  });
