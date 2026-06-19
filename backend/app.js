const express = require("express");
const cors = require("cors");

const validationRoutes = require("./routes/validationRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", validationRoutes);

module.exports = app;