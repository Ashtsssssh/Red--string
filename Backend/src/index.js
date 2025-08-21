
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';
import cors from "cors";

import authRoutes from "./routes/auth.route.js"
import userRoutes from "./routes/user.route.js"
import chatRoutes from "./routes/chat.route.js"

import { protectedRoute } from "./middleware/auth.middleware.js";


import { connectDB } from "./lib/db.js";


dotenv.config();

const PORT = process.env.PORT
const app= express();

// Middleware
app.use(cors({
     origin: "http://localhost:5173",
     credentials:true
}));  // ALLOW 5173 TO SEND THE COOKIES
app.use(express.json());
app.use(cookieParser());

// ROUTERS YAAYY 

   

app.use("/api/auth", authRoutes)

app.use("/api/users", userRoutes)
 
app.use("/api/chat", chatRoutes)
 




app.get("/api/chk" ,( req , res ) => {

     console.log("Check confirmed")
     return res.status(200); 

});

app.get("/api/me" ,protectedRoute, ( req , res ) => {

    // console.log("ME ROUES CALLED",req.user);
     return res.status(200).json({ success: true, user: req.user}); 

});



app.listen( PORT, ()=>{
     console.log(`server started @ port ${PORT}`);
     connectDB();
});   


