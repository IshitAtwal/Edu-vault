const { once } = require("node:events")
const path = require("node:path")

require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true })

const app = require("./app")
const connectDatabase = require("./server/config/db")
const { adminreg } = require("./server/config/seeder")

const port = Number(process.env.PORT || 5000)
const host = process.env.HOST || undefined

async function start() {
    if (!process.env.MONGOBDURL || !process.env.JWTKEY) {
        throw new Error("Set MONGOBDURL and JWTKEY in BackEnd/.env or the environment")
    }

    const database = await connectDatabase(process.env.MONGOBDURL)
    try {
        await adminreg()
        const server = app.listen(port, host)
        await once(server, "listening")
        console.log(`EduVault API listening on port ${server.address().port}`)
    } catch (error) {
        await database.close()
        throw error
    }
}

start().catch((error) => {
    console.error("Could not start EduVault:", error.message)
    process.exitCode = 1
})
