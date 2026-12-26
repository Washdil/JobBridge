const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "JobBridge api is running" });
});

app.listen(3000, () => {
  console.log("server is runnnig on port 3000");
});
