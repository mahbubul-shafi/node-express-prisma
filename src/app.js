const express = require("express");
const dotenv = require("dotenv");
const userRoutes = require("./routes/user.routes");


dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

module.exports = app;