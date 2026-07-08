const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");

/*
=========================================
Show Login Page
=========================================
*/

exports.showLogin = (req, res) => {

    res.render("login");

};

/*
=========================================
Show Register Page
=========================================
*/

exports.showRegister = (req, res) => {

    res.render("register");

};

/*
=========================================
Register Patient
=========================================
*/

exports.register = async (req, res) => {

    try {

        const {
            fullname,
            email,
            password
        } = req.body;

        // Check if user already exists
        const existingUser = await userModel.findByEmail(email);

        if (existingUser) {

            return res.send("Email already exists.");

        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Public registration is always a patient
        await userModel.createUser(

            fullname,

            email,

            hashedPassword,

            "patient"

        );

        res.redirect("/");

    } catch (error) {

        console.log(error);

        res.send("Registration Failed");

    }

};

/*
=========================================
Login
=========================================
*/

exports.login = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user = await userModel.findByEmail(email);

if (!user) {

    return res.send("Invalid Email");

}

// Check account status
if (user.status === "Inactive") {

    return res.send("Your account has been deactivated. Please contact the administrator.");

}

        const match = await bcrypt.compare(

            password,

            user.password

        );

        if (!match) {

            return res.send("Wrong Password");

        }

        req.session.user = {

            id: user.id,

            fullname: user.fullname,

            email: user.email,

            role: user.role

        };

        switch (user.role) {

            case "patient":

                return res.redirect("/patient");

            case "doctor":

                return res.redirect("/doctor");

            case "pharmacy":

                return res.redirect("/pharmacy");

            case "delivery":

                return res.redirect("/delivery");

            case "admin":

                return res.redirect("/admin");

            default:

                return res.redirect("/");

        }

    } catch (error) {

        console.log(error);

        res.send("Login Failed");

    }

};

/*
=========================================
Logout
=========================================
*/

exports.logout = (req, res) => {

    req.session.destroy(() => {

        res.redirect("/");

    });

};