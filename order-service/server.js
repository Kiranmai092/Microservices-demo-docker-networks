const express = require("express");
const redis = require("redis");

const app = express();

const client = redis.createClient({
  url: "redis://redis:6379"
});

client.connect();

app.get("/", async (req, res) => {
  await client.set("order", "Order data cached");
  const data = await client.get("order");

  res.send("📦 Order Service: " + data);
});

app.listen(5000, () => {
  console.log("Order service on 5000");
});
