const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");
require("dotenv").config();

const app = express();

// ==============================
// Database Connection
// ==============================
require("./database/connection");

// ==============================
// View Engine
// ==============================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ==============================
// Middleware
// ==============================
app.use(express.static(path.join(__dirname, "public")));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(
    session({
        secret: "patient_medicare_secret_key",
        resave: false,
        saveUninitialized: false
    })
);

// ==============================
// Routes
// ==============================

// Authentication
app.use("/", require("./routes/auth"));

// Admin
app.use("/admin", require("./routes/admin"));

// Patient Dashboard & Profile
app.use("/patient", require("./routes/patient"));

// Patient Medical Profile & Conditions
app.use("/patient", require("./routes/medicalProfile"));

// Doctor
app.use("/doctor", require("./routes/doctor"));

// Pharmacy
app.use("/pharmacy", require("./routes/pharmacy"));

// Delivery
app.use("/delivery", require("./routes/delivery"));

// ==============================
// 404 Page
// ==============================
app.use((req, res) => {
    res.status(404).send("404 | Page Not Found");
});

// ==============================
// Server
// ==============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});