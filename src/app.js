// server ko config karna 
// but we will not start server here , we will start server in server.js
const express = require("express")
const cookieParser = require("cookie-parser")

const authRouter = require("./routes/auth.routes")
const CookieParser = require("cookieparser")

const app = express()
app.use(CookieParser())
app.use(express ,json())
app.use("/api/auth" ,authRouter )
module.exports = app