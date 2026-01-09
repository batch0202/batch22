const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  res.json({
    message: "Login received",
    username: username
  });
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});
