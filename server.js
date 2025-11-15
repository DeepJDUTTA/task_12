const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    await db.query(sql, [username, email, password]);

    res.send("Registration successful!");
  } catch (err) {
    console.error(err);
    res.send("Error: Could not register user.");
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
