import { verifyToken } from "../utils/token.js";

const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;
    
    if(!authHeader || !authHeader.startsWith("Bearer")) return res.status(401).json({message : "not logged in"});
    try {
        const token = authHeader.split(" ")[1];

        const decodedUser = verifyToken(token);
        req.user = decodedUser;
        next();

    }catch(err){
        res.status(500).json({message : "Server side error" + err.message});
    }

     
}

export {authMiddleware}