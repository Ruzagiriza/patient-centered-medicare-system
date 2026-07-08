const db = require("../database/connection");

/*
=========================================
Get All Users
=========================================
*/

exports.getAllUsers = () => {

    return new Promise((resolve, reject) => {

        const sql = `

        SELECT

            id,

            fullname,

            email,

            role,

            status,

            created_at

        FROM users

        ORDER BY created_at DESC

        `;

        db.query(sql, (err, result) => {

            if (err) return reject(err);

            resolve(result);

        });

    });

};

/*
=========================================
Get User By ID
=========================================
*/

exports.getUser = (id) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM users WHERE id=?",

            [id],

            (err, result) => {

                if (err) return reject(err);

                resolve(result[0]);

            }

        );

    });

};

/*
=========================================
Update User Status
=========================================
*/

exports.updateStatus = (id, status) => {

    return new Promise((resolve, reject) => {

        db.query(

            "UPDATE users SET status=? WHERE id=?",

            [status, id],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};