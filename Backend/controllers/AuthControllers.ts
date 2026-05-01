
import {Request,Response} from 'express'
import User from '../models/User.js';
import bcrypt from  'bcrypt'


//contorler for user registerations 
export const registerUser = async (req:Request ,res:Response)=>{
try{
    const {name,email,password} = req.body;
    //find user by emails 
    const user = await User.findOne({email});
    if(user){

        return res.status(400).json({message: "user already exixsts"})
    }
    const salt = await bcrypt.genSalt(10)
    const hasedPassword = await bcrypt.hash(password,salt)
    const newUser = new User({
        name,email,password:hasedPassword
    })
    await newUser.save()
    //setting new userdat in session

    req.session.isLoggedIn = true;
    req.session.userId= newUser._id;
    return res.json({
        message:"account created succesfully",
        user:{
            _id:newUser._id,
            name:newUser.name,
            email: newUser.email
        }
    })
   

}
 catch(error:any){
        console.log(error);
        res.status(500).json({message:error.message})
    }
}
//new one
export const loginUser = async (req:Request ,res:Response)=>{
try{

 const {email,password} = req.body;
    //find user by emails 
    const user = await User.findOne({email});
    if(!user){

        return res.status(400).json({message: "Invalid email or password"})
    }
    const isPasswordCorrect = await bcrypt.compare(password,user.password)
    if(!isPasswordCorrect){
        return res.status(400).json({message: "Invalid email or password"})

    }

   
    //setting new userdat in session

    req.session.isLoggedIn = true;
    req.session.userId= user._id;
    return res.json({
        message:"login succesful",
        user:{
            _id:user._id,
            name:user.name,
            email: user.email
        }
    })

 



}
catch(error:any){
       console.log(error);
        res.status(500).json({message:error.message})
}
}

//gor log out 
export const logoutUser = async (req:Request ,res:Response)=>{
req.session.destroy((error:any)=>{
    if(error){
        console.log(error)
        return res.status(500).json({message:error.message})
    }
})
        return res.json({message:'logout succesful'})

}
//controler for userverify 
export const verifyUser = async (req:Request ,res:Response)=>{
try{
const {userId} = req.session;

const user = await User.findById(userId).select('-password')
if(!user){
    return res.status(400).json({message :"inavalid user"})
return res.json({user});
    
}


}
catch(error:any){
      console.log(error);
        res.status(500).json({message:error.message})
}
}
