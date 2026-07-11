require("dotenv").config();

const bcrypt = require("bcrypt");
const db = require("./database/connection");

async function seedAdmin() {

    try {

        const email = "admin@medicare.com";

        db.query(

            "SELECT * FROM users WHERE email=?",

            [email],

            async (err, result) => {

                if (err) {

                    console.log(err);

                    process.exit();

                }

                if (result.length > 0) {

                    console.log("✅ Admin already exists.");

                    process.exit();

                }

                const hashedPassword = await bcrypt.hash("admin123", 10);

                db.query(

                    `
                    INSERT INTO users
                    (
                        fullname,
                        email,
                        password,
                        role,
                        status
                    )
                    VALUES (?, ?, ?, ?, ?)
                    `,

                    [

                        "System Administrator",

                        email,

                        hashedPassword,

                        "admin",

                        "Active"

                    ],

                    (err) => {

                        if (err) {

                            console.log(err);

                        } else {

                            console.log("✅ Admin account created successfully.");

                            console.log("--------------------------------");

                            console.log("Email : admin@medicare.com");

                            console.log("Password : admin123");

                            console.log("--------------------------------");

                        }

                        process.exit();

                    }

                );

            }

        );

    } catch (error) {

        console.log(error);

        process.exit();

    }

}

seedAdmin();