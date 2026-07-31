const bcrypt = require("bcrypt")
const User = require('../models/user.model')
const generateToken = require("../utils/generateToken")

async function registerUser(request, response) {
    try {
        const { name, email, password } = request.body
        if (!name || !email || !password) {
            return response.status(400).json({
                "message": "All fields are required"
            })
        }
        const normalizedName = name.trim()
        const normalizedEmail = email.trim().toLowerCase()

        if (!normalizedEmail || !normalizedName) {
            return response.status(400).json({
                "message": "Name and email fields are required"
            })
        }

        if (password.length < 8) {
            return response.status(400).json({
                "message": "Password length should be more than 7 characters"
            })
        }
        const existingUser = await User.findOne({ email: normalizedEmail })
        if (existingUser) {
            return response.status(409).json({
                "message": "Email already exists"
            })
        }
        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword
        })

        return response.status(201).json({
            "message": "User registration successful",
            "user": {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        console.log(error)
        if (error.code === 11000) {
            return response.status(409).json({
                message: "Email already exists"
            })
        }
        return response.status(500).json({
            message: "Internal Server error"
        })
    }
}

async function loginUser(request, response) {
    try {
        const { email, password } = request.body
        if (!email || !password) {
            return response.status(400).json({
                "message": "All fields are required"
            })
        }
        const normalizedEmail = email.trim().toLowerCase()
        const user = await User.findOne({ email: normalizedEmail })
            .select("+password")

        if (!user) {
            return response.status(401).json({
                message: "Invalid email or password"
            })
        }
        const isValidPassword = await bcrypt.compare(password, user.password)
        if (!isValidPassword) {
            return response.status(401).json({
                message: "Invalid email or password"
            })
        }
        const token = generateToken(user._id)
        return response.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        console.log(error);
        return response.status(500).json({
            message: "Unable to login"
        })
    }
}

async function getCurrentUser(request, response) {
    return response.status(200).json({
        user: {
            id: request.user._id,
            name: request.user.name,
            email: request.user.email,
            role: request.user.role
        }
    })
}

module.exports = {
    registerUser, loginUser, getCurrentUser
}