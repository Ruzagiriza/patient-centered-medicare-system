exports.dashboard = (req, res) => {

    res.render("delivery/dashboard", {
        user: req.session.user
    });

};