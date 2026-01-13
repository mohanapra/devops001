const express = require("express");
const app = express();

app.get("/products", (req, res) => res.json(["Product1", "Product2"]));
app.listen(3002, () => console.log("Product service running"));
