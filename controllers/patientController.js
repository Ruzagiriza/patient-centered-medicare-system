const patientModel = require("../models/patientModel");
const dashboardModel = require("../models/dashboardModel");

/*
=========================================
Patient Dashboard
=========================================
*/

exports.dashboard = async (req, res) => {

    try {

        const dashboard = await dashboardModel.getPatientDashboard(
            req.session.user.id
        );

        res.render("patient/dashboard", {

            user: req.session.user,

            dashboard

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load dashboard.");

    }

};

/*
=========================================
Show Personal Profile
=========================================
*/

exports.showProfile = async (req, res) => {

    try {

        const profile = await patientModel.getProfile(
            req.session.user.id
        );

        res.render("patient/profile", {

            user: req.session.user,

            profile

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load profile.");

    }

};

/*
=========================================
Save Personal Profile
=========================================
*/

exports.saveProfile = async (req, res) => {

    try {

        await patientModel.createProfile({

            user_id: req.session.user.id,

            phone: req.body.phone,

            country: req.body.country,

            city: req.body.city,

            address: req.body.address,

            emergency_name: req.body.emergency_name,

            emergency_phone: req.body.emergency_phone

        });

        res.redirect("/patient");

    } catch (error) {

        console.log(error);

        res.send("Unable to save profile.");

    }

};