const db = require("../database/connection");

/*
=========================================
Patient Dashboard
=========================================
*/

exports.getPatientDashboard = (userId) => {

    return new Promise((resolve, reject) => {

        const dashboard = {

            conditions: 0,
            treatmentPlans: 0,
            refills: 0,
            notifications: 0,
            profileCompletion: 0

        };

        // Personal Profile
        db.query(
            "SELECT * FROM patients WHERE user_id=?",
            [userId],
            (err, patient) => {

                if (err) return reject(err);

                if (patient.length > 0)
                    dashboard.profileCompletion += 25;

                // Medical Profile
                db.query(
                    "SELECT * FROM medical_profiles WHERE user_id=?",
                    [userId],
                    (err2, medical) => {

                        if (err2) return reject(err2);

                        if (medical.length > 0)
                            dashboard.profileCompletion += 25;

                        // Conditions
                        db.query(
                            "SELECT COUNT(*) total FROM patient_conditions WHERE user_id=? AND status='Active'",
                            [userId],
                            (err3, condition) => {

                                if (err3) return reject(err3);

                                dashboard.conditions = condition[0].total;

                                if (condition[0].total > 0)
                                    dashboard.profileCompletion += 25;

                                // Treatment Plans
                                db.query(
                                    `
                                    SELECT COUNT(*) total
                                    FROM treatment_plans tp
                                    JOIN patient_conditions pc
                                    ON tp.patient_condition_id=pc.id
                                    WHERE pc.user_id=? AND tp.status='Active'
                                    `,
                                    [userId],
                                    (err4, plans) => {

                                        if (err4) return reject(err4);

                                        dashboard.treatmentPlans = plans[0].total;

                                        if (plans[0].total > 0)
                                            dashboard.profileCompletion += 25;

                                        resolve(dashboard);

                                    }

                                );

                            }

                        );

                    }

                );

            }

        );

    });

};