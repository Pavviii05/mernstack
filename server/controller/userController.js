const { model } = require("mongoose");
const User =require("../model/userModel.js");

const create=async(req,res)=>{
    try{
        const newUser= new  User(req.body);
        const {email}=newUser;
        const userExist =await User.findOne({email})
        if(userExist)
        {
            return res.status(400).json({message:"User Already Exist."});
        }
        const saveData= await newUser.save();
        res.status(200).json(saveData);
    }catch(error){
        res.status(500).json({errorMessage:error.message})
    }
}


const getAllUsers=async(req,res)=>{
    try{
       const userData= await User.find();
       if(!userData || userData.length===0)
       {
        return res.status(404).json({message:"USER DATA NOT FOUND"});
       }
       res.status(200).json(userData);
    }catch(error)
    {
        res.status(500).json({errorMessage:error.message})
    }
}

const getUserById=async(req,res)=>{
    try {
        const id=req.params.id;
    
        const userExist=await User.findById(id);
        if(!userExist)
        {
            return res.status(404).json({message:"USER  NOT FOUND"});
        }
        res.status(200).json(userExist);
    } catch (error) {
     res.status(500).json({errorMessage:error.message})  
    }
}

const updateUser=async(req,res)=>
{
    try {
       const id=req.params.id;
    
        const userExist=await User.findById(id);
        if(!userExist)
        {
            return res.status(404).json({message:"USER  NOT FOUND"});
        } 
        const updateData=await User.findByIdAndUpdate(id,req.body,{
            new:true,
        });
        res.status(200).json(updateData);
    } catch (error) {
      res.status(500).json({errorMessage:error.message})    
    }
};

const deleteUser = async(req,res)=>
{
    try {
        const id=req.params.id;
        const userExist=await User.findById(id);
        if(!userExist)
        {
            return res.status(404).json({message:"USER  NOT FOUND"});
        } 
        await User.findByIdAndDelete(id);
        res.status(200).json({message:"USER DELETED SUCCESSFULLY"})
    } catch (error) {
        res.status(500).json({errorMessage:error.message})   
    }
}
module.exports = { create, getAllUsers,getUserById,updateUser,deleteUser};