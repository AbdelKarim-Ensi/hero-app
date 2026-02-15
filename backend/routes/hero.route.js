const express=require("express")
const router=express.Router()

const {create,list,myId,supprimer,updateHero}=require("../controllers/hero.controllers")


router.post("/ajout",create)
router.get("/list",list) 
router.get("/byid",myId)
router.delete("/delete/:id",supprimer)
router.put("/update",updateHero)
module.exports=router