require("dotenv").config();

const express = require("express");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const cors = require("cors");

const connectDB = require("./config/db");
const User = require("./models/User");

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  })
);

/////////////////////////////////////////////////
// REGISTER
/////////////////////////////////////////////////

app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Check existing user
    const exists = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (exists)
      return res.status(400).json({ msg: "User already exists" });

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    await User.create({
      username,
      email,
      password: hash,
    });

    res.json({ msg: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

/////////////////////////////////////////////////
// LOGIN (username OR email)
/////////////////////////////////////////////////

app.post("/login", async (req, res) => {
  const { identifier, password } = req.body;

  try {
    const user = await User.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    });
    console.log("USER FOUND:", user);

    if (!user)
      return res.status(401).json({ msg: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);

    if (!ok)
      return res.status(401).json({ msg: "Invalid credentials" });

    req.session.user = user.username;

    res.json({ msg: "Login success" });
  } catch {
    res.status(500).json({ msg: "Server error" });
  }
});

/////////////////////////////////////////////////
// DASHBOARD (Protected)
/////////////////////////////////////////////////

app.get("/dashboard", (req, res) => {
  if (!req.session.user)
    return res.status(401).json({ msg: "Unauthorized" });

  res.json({
    username: req.session.user,
  });
});
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ msg: "Logged out" });
  });
});
/////////////////////////////////////////////////

app.listen(PORT, () =>
  console.log(`Backend running at http://localhost:${PORT}`)
);