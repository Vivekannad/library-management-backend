import User from "../models/User.js";
import { generateAccessToken } from "../utils/token.js";
import bcrypt from "bcrypt";



const loginHandler = async(req,res) => {
    const {email , password} = req.body;
    if(!email || !password) return res.status(400).json({message : "fill all fields!!"});

     try{
        const user = await User.findOne({email : email});
        console.log(user);
        if(!user) return res.status(401).json({message : "user not found"});

        const isMatch = await bcrypt.compare(password , user.password);
        if(!isMatch) return res.status(401).json({message : "incorrect password!!"});
        
        const token = generateAccessToken(user);
        
        return res.status(200).json({
            message : "User logged in successfully" , 
            token ,
            user : {
                name : user.name ,
                email: user.email , 
                id : user._id
            }
        });
    }catch(err){
        console.log("something is wrong", err.message);
        return;
    }

}

export {loginHandler}