require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const session = require("express-session")

const feedbackRoutes = require("./routes/feedbackRoutes")
const adminRoutes = require("./routes/adminRoutes")

const app = express()

//middleware = code that runs before routes 
app.use(express.urlencoded({extended : true}))
app.use(express.json())
app.use(express.static("public"))

app.use(session({
    secret:"feedbacksecret",
    resave : false,
    saveUninitialized:true
}))

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err => console.log("DB connection error : " , err))

app.use("/" , feedbackRoutes)
app.use("/admin" , adminRoutes)

app.listen(3000 , ()=>{
    console.log("Server running at localhost....")
})