const express = require("express");
const router = express.Router();

const deliveryController = require("../controllers/deliveryController");
const { checkRole } = require("../middleware/auth");

router.get("/", checkRole("delivery"), deliveryController.dashboard);

module.exports = router;