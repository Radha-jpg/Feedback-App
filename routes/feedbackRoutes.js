const express = require("express")
const router = express.Router()
const Feedback = require("../models/Feedback")
//submit 
router.post("/submit" , async(req,res) => {
    await Feedback.create(req.body)
    res.send("Thank you for your feedback..!")
})

//get all feedback views 
router.get("/feedbacks" , async(req,res)=>{
    const list = await Feedback.find().sort({date:-1})
    res.json(list)
})

module.exports = router