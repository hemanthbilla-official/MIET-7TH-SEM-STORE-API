const { registerUser, loginUser, getCurrentUser } = require("../controllers/auth.controller")
const { protect } = require("../middleware/auth.middleware")

const express = require("express")

const router = express.Router()

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/me', protect, getCurrentUser)

module.exports = router