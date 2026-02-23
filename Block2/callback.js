function verdoppeln(zahl, callback){
    setTimeout(() => {
        const ergebnis = zahl * 2;
        callback(ergebnis);
    }, 1000);
}

verdoppeln(5, (ergebnis) => {
  console.log("Das Ergebnis ist:", ergebnis);
});
 