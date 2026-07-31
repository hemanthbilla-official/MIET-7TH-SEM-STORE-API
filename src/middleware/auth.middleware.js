const jwt = require("jsonwebtoken")
const User = require("../models/user.model")

async function protect(request, response, next) {
    try {
        const authorizationHeader = request.headers.authorization
        if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
            return response.status(401).json({
                message: "Access token is required"
            })
        }
        const token = authorizationHeader.split(" ")[1]
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.userId)
        if (!user) {
            return response.status(401).json({
                message: "User account doesn't exists"
            })
        }
        request.user = user
        next()
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return response.status(401).json({
                message: "Token has expired"
            })
        }
        return response.status(401).json({
            message: "Invalid token"
        })
    }
}
module.exports = {
    protect
}