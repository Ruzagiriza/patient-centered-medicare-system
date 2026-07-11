const db = require("../database/connection");

/*
=========================================
Create Doctor Profile
=========================================
*/

exports.createDoctorProfile = (
    user_id,
    phone,
    specialization,
    license_number,
    hospital
) => {

    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO doctorz
            (
                user_id,
                phone,
                specialization,
                license_number,
                hospital
            )
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(

            sql,

            [
                user_id,
                phone,
                specialization,
                license_number,
                hospital
            ],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};