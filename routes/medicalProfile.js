const express = require("express");

const router = express.Router();

const controller = require("../controllers/medicalProfileController");

const { checkRole } = require("../middleware/auth");

// Medical Profile
router.get(
    "/medical-profile",
    checkRole("patient"),
    controller.showMedicalProfile
);

router.post(
    "/medical-profile",
    checkRole("patient"),
    controller.saveMedicalProfile
);

// Conditions
router.get(
    "/conditions",
    checkRole("patient"),
    controller.showConditions
);

router.post(
    "/conditions",
    checkRole("patient"),
    controller.addCondition
);

module.exports = router;