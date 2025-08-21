
import {StreamChat} from "stream-chat"
import "dotenv/config"

const apiKey = process.env.STEAM_API_KEY
const apiSecret = process.env.STEAM_API_SECRET

if( !apiKey || ! apiSecret){

   console.error("Streat API KEy or Secret Error")
}


const streamClient = StreamChat.getInstance( apiKey, apiSecret);



export const upsertStreamUser = async (userData) => {

    try {   // update + insert
        await streamClient.upsertUsers([userData]);

        console.log("Steam user updated for ",userData);
        
        return userData;
        
    }
    catch(error){ console.log("Error upserting user data ",error); }
}


export const generateSteamToken = async (userId) => {

    try {
        const userIdStr = userId.toString() ;
        return streamClient.createToken(userIdStr) ;

    } catch (error) {
  console.log("Error generating chat token ",error); }
}