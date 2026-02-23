const fs = require('fs');

const path = process.argv[2];
const fileBuffer = fs.readFileSync(path);
const fileString = fileBuffer.toString();
const splitedString = fileString.split('\n').length - 1;

console.log(splitedString);