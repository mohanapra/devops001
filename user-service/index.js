const express = require("express");
const app = express();

app.get("/users", (req, res) => res.json(["User1", "User2"]));
app.listen(3001, () => console.log("User service running"));
