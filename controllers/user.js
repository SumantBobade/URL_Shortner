const User = require("../models/user");
const { randomUUID } = require("crypto");
const { setUser, getUser } = require("../service/auth");

async function handlUserSignup(req, res) {
    const { name, email, password } = req.body;

    await User.create({
        name,
        email,
        password,
    });
    //return res.render("home");
    return res.redirect("/");
}

async function handlUserlogin(req, res) {
    const { email, password } = req.body;

    const user = await User.findOne({
        email,
        password,
    });
    if (!user)
        return res.render("login", {
            error: "Invalid Username or Password"
        });
    const sessionId = randomUUID();
    setUser(sessionId, user);
    res.cookie("uid", sessionId);
    return res.redirect("/");
}

module.exports = {
    handlUserSignup,
    handlUserlogin
}