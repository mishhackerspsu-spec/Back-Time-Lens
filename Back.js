const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

let lastMessage = "";

// Flutter يرسل رسالة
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
    success: true
  });
});

// Unity يقرأ الرسالة مرة واحدة فقط
app.get("/get-message", (req, res) => {
  const msg = lastMessage;

  // امسح بعد الإرسال (مهم جدًا)
  lastMessage = "";

  res.json({
    success: true,
    message: msg
  });
});

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
