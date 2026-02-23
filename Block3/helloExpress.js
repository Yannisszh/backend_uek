const express = require("express")
const port = 3000;

const app = express();

app.get("/",(request,response) => {
    response.send("Hello World")
});

app.listen(port, () => {
    console.log(`Hello World app listening on port ${port}`);
}); 