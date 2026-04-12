const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Softwork Backend LIVE 🏭");
});

// AI diagnosis route
app.post("/ai", (req, res) => {
  const msg = req.body.message?.toLowerCase();

  let reply = "No diagnosis found. Try explaining the fault better.";

  if (msg?.includes("not charging")) {
    reply = "Check charging IC, charging port, battery, and power line.";
  } else if (msg?.includes("no display")) {
    reply = "Check LCD connector, backlight circuit, and display IC.";
  } else if (msg?.includes("network")) {
    reply = "Check RF IC, antenna switch, SIM section, and baseband IC.";
  } else if (msg?.includes("dead")) {
    reply = "Check power IC, battery, and main power rails.";
  }

  res.json({ reply });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Softwork running on port " + PORT);
});
