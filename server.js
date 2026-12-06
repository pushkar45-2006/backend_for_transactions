require("dotenv").config()
const app = require("./src/app") //

const connectToDB = require("./src/config/db")

connectToDB()
app.listen(3000 , ()=>{
    console.log("server is running on the port 3000")
}) // starting the server , telling the server to listen at port 3000 