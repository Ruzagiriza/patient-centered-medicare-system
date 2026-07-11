

/*
=====================================
Doctor Dashboard
=====================================
*/

exports.dashboard = async (req, res) => {

    try {

        const stats = await doctorModel.getDashboardStats();

        res.render("doctor/dashboard", {

            user: req.session.user,

            stats

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load doctor dashboard.");

    }

};

/*
=====================================
Patient List
=====================================
*/

exports.viewPatients = async (req, res) => {

    try {

        const patients = await doctorModel.getPatients();

        res.render("doctor/patients", {

            user: req.session.user,

            patients

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load patients.");

    }

};

/*
=====================================
Patient Details
=====================================
*/

exports.viewPatient = async (req, res) => {

    try {

        const patient = await doctorModel.getPatient(req.params.id);

        res.render("doctor/patientDetails", {

            user: req.session.user,

            patient

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load patient.");

    }

};const doctorModel = require("../models/doctorModel");

/*
=====================================
Doctor Dashboard
=====================================
*/

exports.dashboard = async (req, res) => {

    try {

        const stats = await doctorModel.getDashboardStats();

        res.render("doctor/dashboard", {

            user: req.session.user,

            stats

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load doctor dashboard.");

    }

};

/*
=====================================
Patient List
=====================================
*/

exports.viewPatients = async (req, res) => {

    try {

        const patients = await doctorModel.getPatients();

        res.render("doctor/patients", {

            user: req.session.user,

            patients

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load patients.");

    }

};

/*
=====================================
Patient Details
=====================================
*/

exports.viewPatient = async (req, res) => {

    try {

        const patient = await doctorModel.getPatient(req.params.id);

        res.render("doctor/patientDetails", {

            user: req.session.user,

            patient

        });

    } catch (error) {

        console.log(error);

        res.send("Unable to load patient.");

    }

};
/*
=====================================
Treatment Plans
=====================================
*/

exports.viewTreatmentPlans = async (req, res) => {

    res.render("doctor/treatmentPlans", {

        user: req.session.user

    });

};

/*
=====================================
Show Create Treatment Plan
=====================================
*/

exports.showCreatePlan = async (req, res) => {

    const patient = await doctorModel.getPatient(req.params.id);

    res.render("doctor/createTreatmentPlan", {

        user: req.session.user,

        patient

    });

};

/*
=====================================
Create Treatment Plan
=====================================
*/

exports.createTreatmentPlan = async (req, res) => {

    res.send("Create Treatment Plan - Coming Next");

};