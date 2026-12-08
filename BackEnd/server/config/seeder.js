const bcrypt = require("bcrypt")
const userModel = require("../apis/auth/userModel")

async function adminreg() {
    const email = "admin@gmail.com"
    if (await userModel.exists({ email })) {
        return
    }

    await userModel.create({
        name: "admin",
        email,
        password: await bcrypt.hash("1234", 10),
        userType: 1,
    })
    console.log("Admin account created")
}

module.exports = { adminreg }
