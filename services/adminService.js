const bcrypt = require("bcrypt");

const userModel = require("../models/userModel");
const userManagementModel = require("../models/userManagementModel");

/*
==================================
Dashboard Statistics
==================================
*/

exports.getDashboardStats = async () => {

    const users = await userManagementModel.getAllUsers();

    return {

        totalUsers: users.length,

        patients: users.filter(u => u.role === "patient").length,

        doctors: users.filter(u => u.role === "doctor").length,

        delivery: users.filter(u => u.role === "delivery").length,

        admins: users.filter(u => u.role === "admin").length,

        active: users.filter(u => u.status === "Active").length,

        inactive: users.filter(u => u.status === "Inactive").length

    };

};

/*
==================================
Create User
==================================
*/

exports.createUser = async (fullname, email, password, role) => {

    const existing = await userModel.findByEmail(email);

    if (existing) {

        throw new Error("Email already exists.");

    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.createUser(

        fullname,

        email,

        hashedPassword,

        role

    );

};

/*
==================================
Change Status
==================================
*/

exports.changeStatus = async (id, status) => {

    await userManagementModel.updateStatus(id, status);

};