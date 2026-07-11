const db = require("../database/connection");

/*
=========================================
Doctor Dashboard Statistics
=========================================
*/

exports.getDashboardStats = () => {

    return new Promise((resolve, reject) => {

        const sql = `
        SELECT
            (SELECT COUNT(*) FROM users WHERE role='patient') AS patients,
            (SELECT COUNT(*) FROM treatment_plans) AS plans
        `;

        db.query(sql, (err, result) => {

            if (err) return reject(err);

            resolve(result[0]);

        });

    });

};

/*
=========================================
Get All Patients
=========================================
*/

exports.getPatients = () => {

    return new Promise((resolve, reject) => {

        const sql = `
        SELECT

            users.id,

            users.fullname,

            users.email,

            users.status,

            patients.phone,

            patients.country,

            patients.city

        FROM users

        INNER JOIN patients

        ON users.id = patients.user_id

        WHERE users.role='patient'

        ORDER BY users.fullname ASC
        `;

        db.query(sql, (err, result) => {

            if (err) return reject(err);

            resolve(result);

        });

    });

};

/*
=========================================
Patient Details
=========================================
*/

exports.getPatient = (id) => {

    return new Promise((resolve, reject) => {

        const sql = `
        SELECT

            users.*,

            patients.*

        FROM users

        INNER JOIN patients

        ON users.id = patients.user_id

        WHERE users.id=?
        `;

        db.query(sql,[id],(err,result)=>{

            if(err) return reject(err);

            resolve(result[0]);

        });

    });

};