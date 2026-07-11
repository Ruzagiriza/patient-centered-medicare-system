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
exports.getUserById = (id) => {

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
Update User
=========================================
*/
exports.updateUser = (id, fullname, email) => {

    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE users
            SET
                fullname=?,
                email=?
            WHERE id=?
        `;

        db.query(

            sql,

            [fullname, email, id],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

/*
=========================================
Update Status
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

/*
=========================================
Search Users
=========================================
*/
exports.searchUsers = (keyword) => {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM users
            WHERE
                fullname LIKE ?
                OR email LIKE ?
                OR role LIKE ?
            ORDER BY fullname ASC
        `;

        const search = "%" + keyword + "%";

        db.query(

            sql,

            [search, search, search],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

/*
=========================================
Filter By Role
=========================================
*/
exports.filterRole = (role) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM users WHERE role=? ORDER BY fullname",

            [role],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};

/*
=========================================
Filter By Status
=========================================
*/
exports.filterStatus = (status) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM users WHERE status=? ORDER BY fullname",

            [status],

            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }

        );

    });

};