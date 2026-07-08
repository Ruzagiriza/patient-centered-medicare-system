const bcrypt = require("bcrypt");
const userModel = require("./models/userModel");

async function createAdmin() {

    try {

        // Check if admin already exists
        const existingAdmin = await userModel.findByEmail("admin@hospital.com");

        if (existingAdmin) {
            console.log("Admin account already exists.");
            process.exit();
        }

        // Hash password
        const hashedPassword = await bcrypt.hash("admin123", 10);

        // Create admin user
        await userModel.createUser(
            "System Administrator",
            "admin@hospital.com",
            hashedPassword,
            "admin"
        );

        console.log("==================================");
        console.log("Admin account created successfully!");
        console.log("Email: admin@hospital.com");
        console.log("Password: admin123");
        console.log("==================================");

        process.exit();

    } catch (err) {

        console.log(err);
        process.exit();

    }

}

createAdmin();