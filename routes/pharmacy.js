const express = require("express");
const router = express.Router();

const pharmacyController = require("../controllers/pharmacyController");
const { checkRole } = require("../middleware/auth");

router.get("/", checkRole("pharmacy"), pharmacyController.dashboard);

module.exports = router;