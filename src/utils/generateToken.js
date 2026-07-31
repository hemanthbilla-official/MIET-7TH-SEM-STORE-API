const jwt = require("jsonwebtoken")

function generateToken(userId) {
    const payload = { userId: userId.toString() }
    const JWT_SECRET = process.env.JWT_SECRET;
    const options = {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
    const token = jwt.sign(payload, JWT_SECRET, options)
    return token
}

module.exports = generateToken