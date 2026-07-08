const medicalProfileModel = require("../models/medicalProfileModel");
const patientConditionModel = require("../models/patientConditionModel");

// Show Medical Profile Page
exports.showMedicalProfile = async (req, res) => {

    const profile = await medicalProfileModel.getProfile(req.session.user.id);

    res.render("patient/medicalProfile", {

        user: req.session.user,

        profile

    });

};

// Save Medical Profile
exports.saveMedicalProfile = async (req, res) => {

    await medicalProfileModel.createProfile({

        user_id: req.session.user.id,

        ...req.body

    });

    res.redirect("/patient/conditions");

};

// Show Conditions Page
exports.showConditions = async (req, res) => {

    const conditions = await patientConditionModel.getConditions(

        req.session.user.id

    );

    res.render("patient/conditions", {

        user: req.session.user,

        conditions

    });

};

// Add Condition
exports.addCondition = async (req, res) => {

    await patientConditionModel.addCondition({

        user_id: req.session.user.id,

        ...req.body

    });

    res.redirect("/patient/conditions");

};