const express = require('express')
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout,
    handleGetCurrentUser
} = require("../controller/userController")

router.post("/", handleUserSignup)
router.post("/login", handleUserLogin)
router.post("/logout", handleUserLogout)
router.get("/me", requireAuth, handleGetCurrentUser)

module.exports = router
