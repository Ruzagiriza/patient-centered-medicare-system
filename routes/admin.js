const express = require("express");

const router = express.Router();

const adminController = require("../controllers/adminController");

const { checkRole } = require("../middleware/auth");

/*
=========================================
Admin Dashboard
=========================================
*/

router.get(

    "/",

    checkRole("admin"),

    adminController.dashboard

);

/*
=========================================
View Users
=========================================
*/

router.get(

    "/users",

    checkRole("admin"),

    adminController.viewUsers

);

/*
=========================================
Create Doctor
=========================================
*/

router.get(

    "/doctor/add",

    checkRole("admin"),

    adminController.showDoctorForm

);

router.post(

    "/doctor/add",

    checkRole("admin"),

    adminController.createDoctor

);

/*
=========================================
Create Delivery Company
=========================================
*/

router.get(

    "/delivery/add",

    checkRole("admin"),

    adminController.showDeliveryForm

);

router.post(

    "/delivery/add",

    checkRole("admin"),

    adminController.createDelivery

);

/*
=========================================
Activate User
=========================================
*/

router.get(

    "/status/:id/:status",

    checkRole("admin"),

    adminController.changeStatus

);

module.exports = router;