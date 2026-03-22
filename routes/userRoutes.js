const express = require("express");

const router = express.Router();

const { authenticate, authorize } = require("../middleware/auth");

router.get("/admin", authenticate, authorize(["admin"]), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.get(
  "/edit",
  authenticate,
  authorize(["admin", "editor"]),
  (req, res) => {
    res.json({ message: "Editor Access Granted" });
  },
);

router.get(
  "/profile",
  authenticate,
  authorize(["admin", "editor", "user"]),
  (req, res) => {
    res.json({ message: "User Profile" });
  },
);

module.exports = router;
