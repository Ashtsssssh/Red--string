
import {User} from "../models/User.js"
import jwt from "jsonwebtoken"

import { upsertStreamUser } from "../lib/stream.js";


export async function signup( req, res) {

     
   // console.log(req.body);
    const{ email,password,fullName}=req.body;

  
    try{ 
         
        if( !email || !password || ! fullName ){
            return res.status(400).json({ messages:"All fields are required !"})
        }
        if( password.length <= 6 ){
             return res.status(400).json({ message: "Password should be more than 5 characters"})
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;
        if( !emailRegex.test(email) ) {
            return res.status(400).json({ message: "Invalid email format " });
        } 
        const does_exist=  await User.findOne({ email }) ;

        if( does_exist && does_exist.email === email ){ 
              return res.status(400).json({ message: "User Already exists " });
        }
 

     

       const idx = Math.floor( Math.random() * 100)+1 ;
       const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.jpg`

       const newUser =  await User.create({
        email,
        fullName,
        password,
        profilePic: randomAvatar
       })

       
    try{
       await upsertStreamUser({
        id:newUser._id.toString(),
        name: newUser.fullName,
        image: newUser.profilePic || "",
       });
       //console.log(`Stram User created for ${newUser.fullName}`)
    }
    catch( e ){ console.log("Stream User", e);}

    
    
    const token = jwt.sign({userId: newUser._id}, process.env.JWT_SECRET_KEY,{ expiresIn: "5d" });
        
    res.cookie("jwt",token,
    { maxAge: 5*24*60*60*1000 ,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === 'production'
    });

   // console.log({user:newUser});

    res.status(201).json({success:true, user:newUser}) ;

    } 
    catch(error){  
        console.log("Error in signup controller", error)
        return res.status(500).json({message:"Internal Server Error"})
    }


   
}

export async function logout( req, res) {


     res.cookie("jwt",token,"");

     res.status(201).json({success:true}) ;
     
        
  
}

export async function login( req, res) {


    try{
  
        const {email,password}= req.body;

  // optimal uses one db req instead of 2
       const valid_user = await User.matchEmailPassword({email,password});

       if(!valid_user){  return res.status(401).json({message: "Invalid email or password"})}

     
    
     const token = jwt.sign({userId: valid_user}, process.env.JWT_SECRET_KEY,{ expiresIn: "5d" });
        
     res.cookie("jwt",token,
        { maxAge: 5*24*60*60*1000 ,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === 'production'
        });

     res.status(201).json({success:true, user:valid_user}) ;
     
        
    }

    catch(error){ 
        console.log(error);
         return res.status(500).json({message:"Internal Server Error"});
    }
}



export async function onboarding (req,res) {
    
   try{

    const userId = req.user._id;

    const { fullName,bio,profilePic,location} = req.body;

   // #### FLAWED BUISNESS LOGIC #### 
    if( !fullName || !bio || !profilePic || !location) {
            return res.status(400).json({ 
                message:"All fields are required!!",
            missingFields:[
                !fullName && "fullName",
                !bio && "bio",
                !profilePic && "profilePic",
                !location && "location"
            ].filter(Boolean), }) ;
    }


          
    const updated_user = await User.findByIdAndUpdate(
        userId,
         {...req.body,
          isOnboarded:true
         },
         {new:true}
        );

        if( !updated_user) return res.status(404).json({message : "User not found"}); 
        

        // UPDATE USER INS TREAM !!!????
        try{
        await upsertStreamUser({
            id: updated_user._id.toString(),
            name: updated_user.fullName,
            image: updated_user.profilePic || "",
        })}
        catch(e){ console.log("Steam upsett error")}




        return res.status(200).json({ success: true, user:updated_user});

   }
   catch( error ){
     console.log(error);
         return res.status(500).json({message:"Internal Server Error"});
    }

   
}


