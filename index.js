const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT;
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "JobBridge api is running" });
});

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
