const express = require("express");
const {
  loginAdmin,
  createDefaultAdmin
} = require("../controllers/adminController");

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/seed", createDefaultAdmin);

module.exports = router;