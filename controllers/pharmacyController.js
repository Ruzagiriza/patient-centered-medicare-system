exports.dashboard = (req, res) => {

    res.render("pharmacy/dashboard", {
        user: req.session.user
    });

};