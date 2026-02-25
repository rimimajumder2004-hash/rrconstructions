import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { verifyToken } from "./middleware/authMiddleware.js";
import { authorizeRoles } from "./middleware/roleMiddleware.js";
import { db } from "./config/firebase.js";
import itemRoutes from "./routes/itemRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/items", itemRoutes);

app.get("/", (req, res) => {
  res.send("R.R. Construction Billing API Running...");
});

// 🔥 Firestore test route
app.get("/test-db", async (req, res) => {
  try {
    await db.collection("test").add({
      message: "Firestore Connected Successfully",
      createdAt: new Date()
    });

    res.send("Data written to Firestore");
  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({
      message: error.message,
      code: error.code,
      details: error
    });
  }
});

import { admin } from "./config/firebase.js";

app.get("/debug-project", async (req, res) => {
  res.json({
    adminProjectId: admin.app().options.projectId
  });
});

app.get(
  "/admin-only",
  verifyToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
      user: req.user
    });
  }
);

app.get("/set-admin/:uid", async (req, res) => {
  try {
    await admin.auth().setCustomUserClaims(req.params.uid, {
      role: "admin"
    });

    res.send("Admin role assigned");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});