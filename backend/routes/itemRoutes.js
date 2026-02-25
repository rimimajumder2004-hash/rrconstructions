import express from "express";
import { db } from "../config/firebase.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/*
  CREATE ITEM
  Only admin & accountant
*/
router.post(
  "/",
  verifyToken,
  authorizeRoles("admin", "accountant"),
  async (req, res) => {
    try {
      const item = req.body;

      if (!item.itemName || !item.defaultPrice || !item.gstPercent) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const docRef = await db.collection("items").add({
        ...item,
        createdAt: new Date(),
        createdBy: req.user.uid
      });

      res.json({ id: docRef.id, message: "Item created successfully" });

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

/*
  GET ALL ITEMS
  Any logged-in user
*/
router.get(
  "/",
  verifyToken,
  async (req, res) => {
    try {
      const snapshot = await db.collection("items").get();

      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      res.json(items);

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

export default router;