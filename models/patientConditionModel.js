const db = require("../database/connection");

// Get all conditions for a patient
exports.getConditions = (userId) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM patient_conditions WHERE user_id=? ORDER BY created_at DESC",

            [userId],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

// Add new condition
exports.addCondition = (data) => {

    return new Promise((resolve, reject) => {

        const sql = `
        INSERT INTO patient_conditions
        (
            user_id,
            condition_name,
            diagnosis_date,
            diagnosed_hospital,
            primary_doctor,
            notes
        )
        VALUES (?,?,?,?,?,?)
        `;

        db.query(

            sql,

            [

                data.user_id,

                data.condition_name,

                data.diagnosis_date,

                data.diagnosed_hospital,

                data.primary_doctor,

                data.notes

            ],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};