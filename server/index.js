const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")
const dotenv = require("dotenv")
const database = require("./config/database")
const authRouter = require("./routes/auth.js");
const postRouter = require("./routes/post.js");



dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001


// Middleware entegrasyonu
app.use(cors())
app.use(bodyParser.json({limit: "30mb", extended:true}))
app.use(bodyParser.urlencoded({limit: "30mb", extended:true}))

// Ana Rotalar (Routes)
app.use("/",authRouter)
app.use("/",postRouter)



// DB Bağlantısını çalıştır
database()

app.listen(PORT, () => {
    console.log("server is running", PORT)
})