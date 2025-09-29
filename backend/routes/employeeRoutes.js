import express from "express";
import Employe from "../models/Employe.js";

const router=express.Router()

router.post("/emp",async(req,res)=>{
    try {
       const { name, number, employeeId, department } = req.body;

    if (!name || !number || !employeeId || !department) {
      return res.status(400).json({ message: "All fields are required" });
    }
        
    const exist= await Employe.findOne({employeeId})
    if(exist){
          return res.status(400).json({ message: "Already exists " });
    }
    const employe=await Employe.create({
          name,
      number,
      employeeId,
      department
    })
        res.status(201).json(employe);

    } catch (error) {
         res.status(500).json({ message: "Server Error", error: error.message });
        
    }

})
router.get("/",async(req,res)=>{
    try {
    const { department } = req.query;
    let query={};
    if(department)query.department=department;

    const employees=await Employe.find(query).sort({createdAt:1})
    res.json(employees)
        
    } catch (error) {

        res.status(500).send({message:"Eror in geting the apis ",error:error.message})
    }

})

export default router