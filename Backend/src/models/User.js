
import mongoose, { Mongoose } from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    
    fullName:{ 
        type:String,
        required:true, 
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        minlength: 6
    },
    bio:{
        type:String,
        default:""
    },
    profilePic:{
        type:String,
        default:"", // URL OF PROFILE PIC USONG MULTER??
    },
    isOnboarded:{
        type:Boolean,
        default: false,
    },
    salt:{
        type:String,
    },
    location:{
      type:String,
      default:""
    },
    friends: [ {
       type: mongoose.Schema.Types.ObjectId,
       ref: "User", 
    }] 
},{timestamps:true});
// createdAt, updatedAt




// pre hook
userSchema.pre( "save", async function(next){

  if( ! this.isModified("password")) { return next(); }

  try{

    const salt= await bcrypt.genSalt(10);
    this.password= await bcrypt.hash( this.password, salt);
    this.salt=salt;
    next();
}
catch(error){ next(error); }
    
});


 userSchema.statics.matchEmailPassword = async function ({email,password}) {
    

    const db_user = await this.findOne({email});

    if( !db_user ){ return null; }


    const new_password= await bcrypt.hash( password,db_user.salt);
    // we can use inbuild checker so no need to store salt

    if( new_password != db_user.password ){ return null;}

    return db_user;
}


export const User= mongoose.model("User", userSchema);


