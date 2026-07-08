const express = require("express");

const router = express.Router();

const patientController = require("../controllers/patientController");

const { checkRole } = require("../middleware/auth");

router.get("/",

    checkRole("patient"),

    patientController.dashboard

);

router.get(

    "/profile",

    checkRole("patient"),

    patientController.showProfile

);

router.post(

    "/profile",

    checkRole("patient"),

    patientController.saveProfile

);

module.exports = router;