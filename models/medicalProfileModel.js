const db = require("../database/connection");

/*
==========================
Get Medical Profile
==========================
*/

exports.getProfile = (userId) => {

    return new Promise((resolve, reject) => {

        db.query(

            "SELECT * FROM medical_profiles WHERE user_id=?",

            [userId],

            (err, result)=>{

                if(err) return reject(err);

                resolve(result[0]);

            }

        );

    });

};

/*
==========================
Create Medical Profile
==========================
*/

exports.createProfile = (data) => {

    return new Promise((resolve, reject)=>{

        const sql = `
        INSERT INTO medical_profiles
        (
            user_id,
            condition_name,
            diagnosis_date,
            diagnosed_hospital,
            primary_doctor,
            blood_group,
            height,
            weight,
            allergies,
            medical_history,
            insurance_provider
        )
        VALUES (?,?,?,?,?,?,?,?,?,?,?)
        `;

        db.query(

            sql,

            [

                data.user_id,

                data.condition_name,

                data.diagnosis_date,

                data.diagnosed_hospital,

                data.primary_doctor,

                data.blood_group,

                data.height,

                data.weight,

                data.allergies,

                data.medical_history,

                data.insurance_provider

            ],

            (err,result)=>{

                if(err) return reject(err);

                resolve(result);

            }

        );

    });

};