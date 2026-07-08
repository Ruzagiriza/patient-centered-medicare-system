const express = require("express");

const router = express.Router();

const doctorController = require("../controllers/doctorController");

const { checkRole } = require("../middleware/auth");

router.get(

    "/",

    checkRole("doctor"),

    doctorController.dashboard

);

router.get(

    "/patients",

    checkRole("doctor"),

    doctorController.viewPatients

);

router.get(

    "/patient/:id",

    checkRole("doctor"),

    doctorController.viewPatient

);

module.exports = router;