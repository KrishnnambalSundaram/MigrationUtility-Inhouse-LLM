const authService = require("../services/loginService");

async function login(req, res) {
    try {
        const {email, password}=req.body;
        const {token, existingUser} = await authService.login(email, password);
        res.json({token: token, user: existingUser});
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

module.exports = {
    login
};