const express = require("express");
const axios = require("axios");

const app = express();

app.get("/users", async (req, res) => {
  try {
    const response = await axios.get("http://127.0.0.1:3001/users");
    res.json(response.data);
  } catch (err) {
    res.status(500).send("User service not running");
  }
});

app.get("/products", async (req, res) => {
  try {
    const response = await axios.get("http://127.0.0.1:3002/products");
    res.json(response.data);
  } catch (err) {
    res.status(500).send("Product service not running");
  }
});

app.listen(3000, () => {
  console.log("Gateway running on port 3000");
});
