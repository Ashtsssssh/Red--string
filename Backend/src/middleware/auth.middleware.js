
import jwt from "jsonwebtoken";
import {User} from "../models/User.js"



export const protectedRoute = async ( req,res,next) => {

    try {

        const token = req.cookies.jwt;

        if(!token){  return res.status(401).json ({message:"Unauthorized access"})  }

        const decoded = jwt.verify( token , process.env.JWT_SECRET_KEY) ;
          
        if( !decoded){  return res.status(401).json ({message:"Invalid Token"})  }
        
        const user = await User.findById(decoded.userId).select("-password -salt") ;
      

        if( !user) {
            return res.status(401).json ({message:"Invalid User"})  
        }

        req.user = user ;
        next() ;

    } catch(e){ 
        console.log("AuthMiddleware error",e); res.status(500).json({message:"Internal server error"});  
    }
}