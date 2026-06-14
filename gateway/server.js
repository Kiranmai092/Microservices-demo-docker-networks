const express = require("express");
const axios = require("axios");

const app = express();

app.get("/users", async (req, res) => {
  const response = await axios.get("http://user-service:4000");
  res.send(response.data);
});

app.get("/orders", async (req, res) => {
  const response = await axios.get("http://order-service:5000");
  res.send(response.data);
});

app.listen(3000, () => {
  console.log("API Gateway running on port 3000");
});
