const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// Login Page
router.get("/", authController.showLogin);

// Register Page
router.get("/register", authController.showRegister);

// Register User
router.post("/register", authController.register);

// Login User
router.post("/login", authController.login);

// Logout
router.get("/logout", authController.logout);

module.exports = router;