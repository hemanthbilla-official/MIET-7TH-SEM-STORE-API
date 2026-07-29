const bcrypt = require("bcrypt")

const password = "hemanth@123"

async function hashMyPassword() {
    const hashedPassword = await bcrypt.hash(password, 12)
    console.log(`Original Password : ${password}`)
    console.log(`Hashed Password : ${hashedPassword}`)
    const isValidPassword = await bcrypt.compare("Hemanth", hashedPassword)
    console.log(isValidPassword)
}
hashMyPassword()