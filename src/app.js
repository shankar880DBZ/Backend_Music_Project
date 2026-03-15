const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.routes.js");
const musicRouter = require("./routes/music.routes.js");

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/music", musicRouter);

app.get("/", (req, res) => {
  res.send("Server is Running");
  res.status(200).json({
    message: "Hello World !",
  });
});

/* Test Models : jest , supertest, express-validator */

module.exports = app;
