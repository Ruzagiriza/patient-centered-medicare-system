const db = require("../database/connection");

/*
=====================================
Doctor Dashboard Statistics
=====================================
*/

exports.getDashboard = () => {

    return new Promise((resolve, reject) => {

        const dashboard = {};

        db.query(
            "SELECT COUNT(*) total FROM patient_conditions WHERE status='Active'",
            (err, result) => {

                if (err) return reject(err);

                dashboard.conditions = result[0].total;

                db.query(
                    "SELECT COUNT(*) total FROM treatment_plans WHERE status='Active'",
                    (err2, result2) => {

                        if (err2) return reject(err2);

                        dashboard.treatmentPlans = result2[0].total;

                        db.query(
                            "SELECT COUNT(*) total FROM users WHERE role='patient'",
                            (err3, result3) => {

                                if (err3) return reject(err3);

                                dashboard.patients = result3[0].total;

                                resolve(dashboard);

                            }
                        );
                    }
                );
            }
        );

    });

};

/*
=====================================
Get All Patients
=====================================
*/

exports.getPatients = () => {

    return new Promise((resolve, reject) => {

        const sql = `
        SELECT
            users.id,
            users.fullname,
            users.email,
            patients.phone,
            patients.country,
            patients.city
        FROM users
        LEFT JOIN patients
            ON users.id = patients.user_id
        WHERE users.role='patient'
        ORDER BY users.fullname
        `;

        db.query(sql, (err, result) => {

            if (err) return reject(err);

            resolve(result);

        });

    });

};

/*
=====================================
Get Complete Patient Record
=====================================
*/

exports.getPatientRecord = (userId) => {

    return new Promise((resolve, reject) => {

        const sql = `

        SELECT

            users.id,
            users.fullname,
            users.email,

            patients.phone,
            patients.country,
            patients.city,
            patients.address,

            medical_profiles.blood_group,
            medical_profiles.height,
            medical_profiles.weight,
            medical_profiles.allergies,
            medical_profiles.medical_history

        FROM users

        LEFT JOIN patients

        ON users.id=patients.user_id

        LEFT JOIN medical_profiles

        ON users.id=medical_profiles.user_id

        WHERE users.id=?

        `;

        db.query(sql, [userId], (err, patient) => {

            if (err) return reject(err);

            db.query(

                "SELECT * FROM patient_conditions WHERE user_id=?",

                [userId],

                (err2, conditions) => {

                    if (err2) return reject(err2);

                    resolve({

                        patient: patient[0],

                        conditions

                    });

                }

            );

        });

    });

};