const express = require("express");
const app = express();
require("dotenv").config();
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoutes");
const userRoute = require("./routes/userRoute");
const jobRoute = require("./routes/jobRoutes");
const errorHandler = require("./middleware/errorHandler");
const PORT = process.env.PORT;

app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.json({ message: "JobBridge api is running" });
});

app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/job", jobRoute);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
