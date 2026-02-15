const hero=require("../models/hero.model")

const create=(req,res)=>{ 
    let data=req.body
    let HERO=new hero(data) 
    HERO.save()
    .then(
        	(resulat)=>{
            		res.send(resulat);           
        		}
    		)
    	.catch(
        	(err)=>{
            		res.send(err);            
        		}
    		)     
}
const list=(req,res)=>{  
    hero.find() 
    .then(
        	(resulat)=>{
            		res.send(resulat);            
        		}
    		)
    	.catch(
        	(err)=>{
            		res.send(err);          
        		}
    		)     
    
}
const myId=(req,res)=>{ 
    hero.findById({_id:req.params.id})
    
    .then(
        	(resulat)=>{
            		res.send(resulat);          
        		}
    		)
    	.catch(
        	(err)=>{
            		res.send(err);    
        		}
    		)        
}
const supprimer=(req,res)=>{
    hero.findByIdAndDelete({_id:req.params.id})
       .then(
        	(resulat)=>{
            		res.send(resulat);
        		}
    		)
    	.catch(
        	(err)=>{
            		res.send(err);     
        		}
    		) 
}
const updateHero=(req,res)=>{
    hero.findByIdAndUpdate({_id:req.params.id},req.body)
    .then(
        	(resulat)=>{
            		res.send(resulat);          
        		}
    		)
    	.catch(
        	(err)=>{
            		res.send(err);        
        		}
    		) 

    
}
module.exports={create,list,myId,supprimer,updateHero}