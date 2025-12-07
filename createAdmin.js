require("dotenv").config()
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const Admin = require("./models/Admin")

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("DB Connected")

    // Hash password
    const hashedPassword = await bcrypt.hash("admin123", 10)

    // Create admin user
    await Admin.create({
      username: "admin",
      password: hashedPassword
    })

    console.log("Admin user created!")
    mongoose.disconnect()
  })
  .catch(err => console.log("Error:", err))
