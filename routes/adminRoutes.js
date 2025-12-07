const express = require("express")
const router = express.Router()
const bcrypt = require("bcrypt")
const Admin = require("../models/Admin")
const Feedback = require("../models/Feedback")

//admin login 
router.post("/login" , async(req , res)=>{
    const admin = await Admin.findOne({username : req.body.username})
    if(!admin) return res.send("User not found")

    const valid = await bcrypt.compare(req.body.password , admin.password)

    if(!valid) return res.send("Wrong password")

    req.session.admin = admin._id
    res.redirect("/admin.html")
})

//get all feedbacks 
router.get("/data" , async(req,res) => {
    if(!req.session.admin) return res.send("Unauthorized")
    const data = await Feedback.find()
    res.json(data)
})
//delete feeback
router.delete("/delete/:id" , async(req,res)=>{
    if(!req.session.admin) return res.send("Unauthorized")
    await Feedback.findByIdAndDelete(req.params.id)
    res.send("Deleted")
})

module.exports = router