const mongoose = require("mongoose")

async function connectDatabase(uri) {
    await mongoose.connect(uri)
    console.log("Database connected")
    return mongoose.connection
}

module.exports = connectDatabase
