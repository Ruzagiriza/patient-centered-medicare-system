const doctorModel = require("../models/doctorModel");

/*
=====================================
Dashboard
=====================================
*/

exports.dashboard = async (req, res) => {

    const dashboard = await doctorModel.getDashboard();

    res.render("doctor/dashboard", {

        user: req.session.user,

        dashboard

    });

};

/*
=====================================
Patient List
=====================================
*/

exports.viewPatients = async (req, res) => {

    const patients = await doctorModel.getPatients();

    res.render("doctor/patients", {

        user: req.session.user,

        patients

    });

};

/*
=====================================
Single Patient
=====================================
*/

exports.viewPatient = async (req, res) => {

    const data = await doctorModel.getPatientRecord(

        req.params.id

    );

    res.render("doctor/patientDetails", {

        user: req.session.user,

        patient: data.patient,

        conditions: data.conditions

    });

};