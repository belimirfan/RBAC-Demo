const express = require("express");
const jwt = require("jsonwebtoken");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const SECRET = "mysecretkey";

const users = [
  { id: 1, username: "admin", password: "123", role: "admin" },
  { id: 2, username: "faculty", password: "123", role: "editor" },
  { id: 3, username: "student", password: "123", role: "user" },
];

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/login.html");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid Login" });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, {
    expiresIn: "1h",
  });

  res.json({ token });
});

app.use("/api", userRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
