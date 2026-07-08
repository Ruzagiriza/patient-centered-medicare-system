const db = require("../database/connection");

// Check whether profile exists
exports.getProfile = (userId) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM patients WHERE user_id = ?",

            [userId],

            (err, result) => {

                if (err) return reject(err);

                resolve(result[0]);

            }

        );

    });

};

// Save patient profile
exports.createProfile = (data) => {

    return new Promise((resolve, reject) => {

        const sql = `
        INSERT INTO patients
        (user_id, phone, country, city, address, emergency_name, emergency_phone)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(

            sql,

            [
                data.user_id,
                data.phone,
                data.country,
                data.city,
                data.address,
                data.emergency_name,
                data.emergency_phone
            ],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};