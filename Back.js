const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

let lastMessage = "";

// Flutter -> Server
app.post("/set-message", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      success: false,
      message: "message is required"
    });
  }

  lastMessage = message;

  console.log("📩 Received:", message);

  res.json({
    success: true,
    message: message
  });
});

// Unity -> Server
app.get("/get-message", (req, res) => {

  const msg = lastMessage;

  // امسح الرسالة بعد إرسالها
  lastMessage = "";

  res.json({
    success: true,
    message: msg
  });
});

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
