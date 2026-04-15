import jwt from "jsonwebtoken"

const generateAccessToken = (user) => {
    const token =  jwt.sign(
    {
    name : user.name ,
    email : user.email ,
    role : user.role,
    _id: user._id
    } , process.env.ACCESS_TOKEN_SECRET , 
    {expiresIn : "30m"}
    );
  return token;
}

const verifyToken = (token) => {
    return jwt.verify(token , process.env.ACCESS_TOKEN_SECRET);
}

export {
    generateAccessToken , 
    verifyToken
}