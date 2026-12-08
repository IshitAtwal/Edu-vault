const path = require("node:path")
const express = require("express")
const cors = require("cors")
const apiRoutes = require("./server/routes/apiroutes")
const userRoutes = require("./server/routes/user")

const app = express()
const frontend = path.resolve(__dirname, "../FrontEnd/dist")

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use("/apis", apiRoutes)
app.use("/user", userRoutes)
app.use(["/apis", "/user"], (_request, response) => {
    response.status(404).json({ success: false, message: "API route not found" })
})

app.use(express.static(path.join(__dirname, "server/public")))
app.use(express.static(frontend))
app.get("/{*page}", (request, response, next) => {
    if (path.extname(request.path) || !request.accepts("html")) {
        return next()
    }

    response.sendFile(path.join(frontend, "index.html"))
})

module.exports = app
