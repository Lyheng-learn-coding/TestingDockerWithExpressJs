const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const db = require("./src/models");

const testConnection = async () => {
  try {
    await db.sequelize.authenticate();
    console.log("Connected to database successfully!");
  } catch (error) {
    console.log("Failed to connect to database:", error);
  }
};

testConnection();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
