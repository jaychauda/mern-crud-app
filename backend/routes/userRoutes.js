const express = require("express");
const User = require("../models/User");
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

// READ ALL
router.get("/", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

// READ ONE
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.send(user);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.send(user);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send({ message: "User Deleted" });
});

module.exports = router;
