const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

const app = express();
app.use(express.json());
app.use(cors());

// Firebase
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// ---------------- LOGIN ----------------
app.post("/login", async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ message: "idToken required" });
    }

    const decoded = await admin.auth().verifyIdToken(idToken);
    const uid = decoded.uid;

    const deviceDoc = await db.collection("devices").doc(uid).get();

    if (!deviceDoc.exists) {
      return res.status(404).json({ message: "No device linked" });
    }

    res.json(deviceDoc.data());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- SHARED STATE ----------------
let lastMessage = "";

// Flutter → Server
app.post("/set-message", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "message required" });
  }

  lastMessage = message;

  console.log("📩 From Flutter:", message);

  res.json({ status: "ok", message });
});

// Unity → Server
app.get("/get-message", (req, res) => {
  res.json({ message: lastMessage });
});

// ---------------- START ----------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});