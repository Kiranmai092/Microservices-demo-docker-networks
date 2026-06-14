const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://mongo:27017/users");

app.get("/", (req, res) => {
  res.send("👤 User Service Running");
});

app.listen(4000, () => {
  console.log("User service on 4000");
});
