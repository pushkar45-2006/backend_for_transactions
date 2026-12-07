require("dotenv").config()
const app = require("./src/app") //

const connectToDB = require("./src/config/db")

async function startServer() {
    await connectToDB()

    app.listen(3000, () => {
        console.log("server is running on the port 3000")
    })
}

startServer().catch(() => {
    process.exit(1)
})