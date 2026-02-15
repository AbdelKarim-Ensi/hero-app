//express 
const express=require("express")
const app=express()
app.use(express.json())
// cors
const cors=require("cors")
app.use(cors())
//mongoose db
require("./config/connect")
//router
const heroroute = require("./routes/hero.route")
app.use('/hero',heroroute)






app.listen(3000,()=>{
    console.log("server work")
})