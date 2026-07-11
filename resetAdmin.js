require("dotenv").config();

const bcrypt = require("bcrypt");
const db = require("./database/connection");

async function resetPassword() {

    const hash = await bcrypt.hash("admin123", 10);

    db.query(
        "UPDATE users SET password=? WHERE role='admin'",
        [hash],
        (err) => {

            if (err) {
                console.log(err);
            } else {
                console.log("✅ Admin password reset successfully.");
                console.log("Email: admin@medicare.com");
                console.log("Password: admin123");
            }

            process.exit();
        }
    );

}

resetPassword();