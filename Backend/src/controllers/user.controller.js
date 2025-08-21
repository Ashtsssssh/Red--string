
import FriendRequest from "../models/Friendrequest.js";
import { User } from "../models/User.js";


export async function getRecommendedUsers(req,res) {
    
    try{

        const currentUserId = req.user._id;
        const currentUser = req.user;

        const recommendedUsers = await User.findMany({
            $and: [
                {_id: {$ne: currentUserId}},
                {$id : {$nin: currentUser.friends}},
                {isOnboarded:true}
            ]
        })

         res.status(200).json(recommendedUsers);
    }
    catch(e){ console.log("user controller error",e)}
}


export async function getMyFriends(req,res) {
   
    try{

        const currentUserId = req.user._id;
        const currentUser = req.user;

        const friends = await User.findById(req.user.id)
        .select("friends")
        .populate("friends","fullName profilePic location")
         
        

       res.status(200).json(friends);
    }
    catch(e){ console.log("user controller error",e)}
}


export async function sendFriendRequest(req,res) {
    
try{
       
        const myId= req.user.id;
        const friendId= req.params.id; 
        //#### TODO ID LEAK MAYBE PUT ID IN BODY OF REQUEST

        if( myId===friendId){ return res.status(400).json({message:"You cant request yourself!"}) ; }

        const recipient= User.findById(friendId);
        if(! recipient){  return res.status(404).json({message:"Recipient not found!"}) ; }

        if( recipient.friends.includes(myId)){ return res.status(400).json({message:"Already a friend!"}) ;}

        const existingRequest = await FriendRequest.findOne({
            $or: [
                {sender:myId, recipient:friendId },
                {sender:friendId, recipient:myId },
            ],
         });
        if( existingRequest ){ return res.status(400).json({message:"A request already sent/recived"}) ;}
        

        const friendRequest = await FriendRequest.create({
            sender:myId,
            recipient:friendId,
        });

        return res.status(201).json(friendRequest)

}
    
catch(e){ 
    console.log("snend request error!!  ",e);
}
}




export async function acceptFriendRequest(req,res) {
    
try{
       
        const myId= req.user.id;
        const friendId= req.params.id; 
        //I PASS REQ SENDER ID INPARAMS!!!!!

        // const frequestId= req.params;
        // const friendRequest = await FriendRequest.findById(requestId);
       

        const friendRequest = await FriendRequest.findOne({
            sender:friendId,
            recipient:myId,
        });
       
        // not necessary in my logic i check im recipient only na!
        // if( friendRequest.recipient.toString() !== req.user.id ){
        //      return res.status(404).json({ message: "Somwthing went wrong"})
        // }

        if( !friendRequest ){ return res.status(400).json("NO REQUEST FOUND")}
         
    

     try{
             // myId frinedId from friendRequest.sender, .reciever
     await User.findByIdAndUpdate(myId,{$addToSet: {friends: friendId }});
     await User.findByIdAndUpdate(friendId,{$addToSet:{friends: myId }});
    
    } catch(e){ console.log("Frined adding error",e); }


     //DELETE REQUEST
     //WE CAN ALSO CHANGE STATUS TO ACCEPTED!!
     await  FriendRequest.findOneAndDelete({
            $or: [
                {sender:myId, recipient:friendId },
                {sender:friendId, recipient:myId },
            ],
         });

       
        return res.status(200).json({message:" Friend Req accepted! Request accepted !"})

}
    
catch(e){ 
    console.status(500).log("send request error!!  ",e);
}
}


export async function getFriendRequests(req,res) {


    try{
         
        const requests= await FriendRequest.find({ recipient: req.user.id }).populate("sender"," fullName profilePic");
       
        return res.status(200).json({ requests });

    }catch(e){ 
        console.log(e)
        return res.status(500).json({message:"Internal Server Error"});
    }
    
}



export async function outgoingFriendRequests(req,res) {


    try{
         
        const requests= await FriendRequest.find({ sender: req.user.id }).populate("recipient","fullName profilePic");
      
        return res.status(200).json({ requests });

    }catch(e){ 
        console.log(e)
        return res.status(500).json({message:"Internal Server Error"});
    }
    
}
