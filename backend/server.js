const express = require("express");
const cors = require("cors");

const app = express();
const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 4000;
const users = [];

app.use(cors());
app.use(express.json());

app.get("/users", (_req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const name = req.body?.name?.trim();
  const email = req.body?.email?.trim().toLowerCase();

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required." });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }

  const user = {
    id: Date.now().toString(),
    name,
    email
  };

  users.push(user);
  res.status(201).json(user);
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Backend running on http://${HOST}:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the other process using it, then run npm run dev again.`
    );
  } else {
    console.error("Backend failed to start:", error);
  }

  process.exit(1);
});
