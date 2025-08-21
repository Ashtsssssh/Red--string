

import { generateSteamToken } from "../lib/stream.js";

export async function getStreamToken(req,res) {
    

    try{

         const token = generateSteamToken(req.user.id);

         res.status(200).json({ token });

    }  catch( e ){
        console.log("Error in getStreamToken", e.message)
        res.status(500).json({message:"Internal server error"})
    }
}