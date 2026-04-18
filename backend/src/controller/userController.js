const User = require("../model/user")
const serverConfig = require("../config/serverConfig");
const {
    hashPassword,
    comparePassword,
    createAccessToken,
    getAuthCookieOptions
} = require("../service/authService");

function sanitizeUser(user) {
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
    };
}

async function handleUserSignup(req,res){
    try {
        const {name, email, password} = req.body;

        console.log("User signup request received:", { name, email });

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "name, email, and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({ message: "email already exists" });
        }

        const createdUser = await User.create({
            name,
            email: normalizedEmail,
            password: hashPassword(password)
        });

        const token = createAccessToken(createdUser);
        res.cookie(
            serverConfig.AUTH_COOKIE_NAME,
            token,
            getAuthCookieOptions()
        );

        return res.status(201).json({
            message: "user has been created",
            token,
            user: sanitizeUser(createdUser)
        });
    } catch (error) {
        console.error("User signup failed:", error)
        return res.status(500).json({ message: "failed to create user" });
    }
}

async function handleUserLogin(req, res){
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "email and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail }).select("+password");

        if (!user || !comparePassword(password, user.password)) {
            return res.status(401).json({
                message: "invalid email or password"
            });
        }

        const token = createAccessToken(user);
        res.cookie(
            serverConfig.AUTH_COOKIE_NAME,
            token,
            getAuthCookieOptions()
        );

        return res.status(200).json({
            message: "user has been logged in",
            token,
            user: sanitizeUser(user)
        });
    } catch (error) {
        console.error("User login failed:", error)
        return res.status(500).json({ message: "failed to login" });
    }
}

function handleUserLogout(_req, res) {
    res.clearCookie(serverConfig.AUTH_COOKIE_NAME, getAuthCookieOptions());
    return res.status(200).json({ message: "user has been logged out" });
}

function handleGetCurrentUser(req, res) {
    return res.status(200).json({
        user: sanitizeUser(req.user)
    });
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout,
    handleGetCurrentUser
}
