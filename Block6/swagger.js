const swaggerAutogen = require("swagger-autogen")({ openapi: "3.0.0" });

const doc = {
  info: {
    title: "BookShop API",
    description: "Einfache Bibliothek-API mit Book und Lend Endpunkten"
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local server"
    }
  ],
  tags: [
    { name: "Book", description: "Book Endpunkte" },
    { name: "Lend", description: "Lend Endpunkte" }
  ],
  components: {
    schemas: {
      Book: {
        isbn: "9780132350884",
        title: "Clean Code",
        author: "Robert C. Martin",
        year: 2008
      },
      BookInput: {
        isbn: "9780132350884",
        title: "Clean Code",
        author: "Robert C. Martin",
        year: 2008
      },
      Lend: {
        id: "1",
        customerId: "C100",
        isbn: "9780132350884",
        borrowedAt: "2026-02-18T14:00:00.000Z",
        returnedAt: null
      },
      LendInput: {
        customerId: "C100",
        isbn: "9780132350884"
      },
      Error: {
        error: "Book not found"
      }
    }
  }
};

const outputFile = "./swagger.json";
const endpointsFiles = ["./BookShop.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);
