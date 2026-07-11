const bcrypt = require("bcrypt");

const userModel = require("../models/userModel");
const userManagementModel = require("../models/userManagementModel");
const doctorManagementModel = require("../models/doctorManagementModel");
/*
=========================================
Admin Dashboard
=========================================
*/

exports.dashboard = async (req, res) => {

    try {

        const users = await userManagementModel.getAllUsers();

        const stats = {

            totalUsers: users.length,

            patients: users.filter(u => u.role === "patient").length,

            doctors: users.filter(u => u.role === "doctor").length,

            delivery: users.filter(u => u.role === "delivery").length,

            admins: users.filter(u => u.role === "admin").length

        };

        res.render("admin/dashboard", {

            user: req.session.user,

            stats

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load dashboard.");

    }

};

/*
=========================================
View Users
=========================================
*/

exports.viewUsers = async (req, res) => {

    try {

        const users = await userManagementModel.getAllUsers();

        res.render("admin/users", {

            user: req.session.user,

            users

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load users.");

    }

};

/*
=========================================
Show Create Doctor
=========================================
*/

exports.showDoctorForm = (req, res) => {

    res.render("admin/addDoctor", {

        user: req.session.user

    });

};

/*
=========================================
Create Doctor
=========================================
*/

exports.createDoctor = async (req, res) => {

    try {

        const {

            fullname,
            email,
            password,
            phone,
            specialization,
            license_number,
            hospital

        } = req.body;

        const existing = await userModel.findByEmail(email);

        if (existing) {

            return res.send("Email already exists.");

        }

        const hashed = await bcrypt.hash(password, 10);

        // Create login account
        const result = await userModel.createUser(

            fullname,

            email,

            hashed,

            "doctor"

        );

        // Create doctor's professional profile
        await doctorManagementModel.createDoctorProfile(

            result.insertId,

            phone,

            specialization,

            license_number,

            hospital

        );

        res.redirect("/admin/users");

    } catch (error) {

    console.error("CREATE DOCTOR ERROR:");
    console.error(error);

    res.status(500).send(error.message);

}
};

/*
=========================================
Show Delivery Form
=========================================
*/

exports.showDeliveryForm = (req, res) => {

    res.render("admin/addDelivery", {

        user: req.session.user

    });

};

/*
=========================================
Create Delivery Account
=========================================
*/

exports.createDelivery = async (req, res) => {

    try {

        const {

            fullname,

            email,

            password

        } = req.body;

        const existing = await userModel.findByEmail(email);

        if (existing) {

            return res.send("Email already exists.");

        }

        const hashed = await bcrypt.hash(password, 10);

        await userModel.createUser(

            fullname,

            email,

            hashed,

            "delivery"

        );

        res.redirect("/admin/users");

    } catch (error) {

        console.log(error);

        res.send("Unable to create delivery account.");

    }

};

/*
=========================================
Activate / Suspend User
=========================================
*/

exports.changeStatus = async (req, res) => {

    try {

        await userManagementModel.updateStatus(

            req.params.id,

            req.params.status

        );

        res.redirect("/admin/users");

    } catch (error) {

        console.log(error);

        res.send("Unable to update status.");

    }

};