import User from "../models/User.js";
import bcrypt from "bcrypt"

const addNewMemberHandler = async(req,res) => {
    const {name  ,  email , password } = req.body;
    if(!name || !email || !password ){
      return  res.status(400).json({message : "all fields required."});
    }
    const user = await User.findOne({email});
    
    if(user) {
        return res.status(400).json({message : "User already is registered"});
    }

    const hashedPass = await bcrypt.hash(password , 10);

    User.create({
        name , 
        email , 
        password : hashedPass
    });

    res.status(201).json({
        message : "User created Successfully" 
    })
}

const removeMemberHandler = async(req,res) => {
    const {email} = req.body;
    if( !email){
        return res.status(400).json({message : "all fields required."});
    }

    const user = await User.findOne({email});
    
    if(!user) {
        return res.status(400).json({message : "User not found!!"});
    }

    const deletedUser = await User.findOneAndDelete({email});

    console.log(deletedUser);

    res.status(200).json({message : "User successfully Deleted."});
}

const viewMembersHandler = async(req,res) => {
    const users  = await User.find({role : "member"});
    res.status(200).json({message : "Successfully fetched all members" , user : users});

}

export {
    addNewMemberHandler , 
    viewMembersHandler, 
    removeMemberHandler
}