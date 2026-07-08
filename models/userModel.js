const db = require("../database/connection");

/*
=========================================
Create New User
=========================================
*/

exports.createUser = (fullname, email, password, role) => {

    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO users
            (fullname, email, password, role, status)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(

            sql,

            [fullname, email, password, role, "Active"],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

/*
=========================================
Find User By Email
=========================================
*/

exports.findByEmail = (email) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM users WHERE email=?",

            [email],

            (err, result) => {

                if (err) return reject(err);

                resolve(result[0]);

            }

        );

    });

};

/*
=========================================
Find User By ID
=========================================
*/

exports.findById = (id) => {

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
Get All Users
=========================================
*/

exports.getAllUsers = () => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT
                id,
                fullname,
                email,
                role,
                status
            FROM users
            ORDER BY id DESC
            `,

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

/*
=========================================
Update User
=========================================
*/

exports.updateUser = (id, fullname, email, role) => {

    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE users
            SET
                fullname=?,
                email=?,
                role=?
            WHERE id=?
        `;

        db.query(

            sql,

            [fullname, email, role, id],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

/*
=========================================
Change User Status
=========================================
*/

exports.changeStatus = (id, status) => {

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

/*
=========================================
Delete User
=========================================
*/

exports.deleteUser = (id) => {

    return new Promise((resolve, reject) => {

        db.query(

            "DELETE FROM users WHERE id=?",

            [id],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};