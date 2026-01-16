const User=require('../models/userModel')
 
const jwt=require('jsonwebtoken')

//user registration

exports.userRegister=async(req,res)=>{
    console.log("inside register method");
    console.log(req.body);
    const{username,email,password}=req.body

    try{
        const existingUser=await User.findOne({email})

        if(existingUser){
            res.status(402).json({message:"user already exist"})
        }
        else{
            const newUser=new User({username,email,password})
            await newUser.save()
            res.status(200).json({message:"register successfully",newUser})
        }
    }catch(err){
       res.status(500).json("server err"+err)
    }
    
}

//user login

exports.userLogin = async (req, res) => {
    console.log('inside login method');
    console.log(req.body);

    const { email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(401).json({ message: "User not found! Please Register" });
        }

        if (existingUser.password !== password) {
            return res.status(401).json({ message: "Password mismatch" });
        }

        // Token generation
        const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role },process.env.jwtkey);

        console.log("Generated Token:", token);

        // Send full response
        return res.status(200).json({ message: "User login successful", existingUser,token: token});

    } catch (err) {
        return res.status(500).json({ message: "Server error: " + err });
    }
};

exports.Googlelogin=async(req,res)=>{
    console.log(req.body);
    const{email,username,photo}=req.body
    try{
      const existingUser=await User.findOne({email})
      if(existingUser){
        //token generation
        const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role },process.env.jwtkey);
        // Send full response
        return res.status(200).json({ existingUser,token});
      }
      else{
        const newUser=new User({username,email,password:'googlepswd',profile:photo})
        await newUser.save()
        //generate token
        const token = jwt.sign({ userMail:newUser.email, role:newUser.role },process.env.jwtkey);
         console.log(token);
         //token send to client
         res.status(200).json({existingUser:newUser,token}) 
      }
    }
    catch(err){
        res.status(500).json({message:"Error"+err})
    }
    
}

//get all users for admin

exports.admingetalluser=async(req,res)=>{
    try{
       const response=await User.find({role:{$ne:"Admin"}})
       res.status(200).json({message:"user data fetched",response})
    }
    catch(err){
    res.status(500).json("error",err)
    }
}

//update profile

exports.updateadminprofile=async(req,res)=>{
    console.log(req.body);
    const{username,bio,password,profile}=req.body
    //get email:req.file
    const email=req.payload
    //get role
    const role=req.role
    //updated profilephoto:req.file

    const uploadedprofile=req.file?req.file.filename:profile

    try{
            const updatedAdmin=await User.findOneAndUpdate({email},{username,email,password,profile:uploadedprofile,bio,role},{new:true})
            await updatedAdmin.save()
             res.status(200).json({message:"profile updatedsuccessfully",updatedAdmin})
       
    }
    catch(err){
        res.status(500).json("server error",err)
    }
    
}

//get admin
exports.getAdmin=async(req,res)=>{
    try{
       const response=await User.findOne({role:{$eq:"Admin"}})
       res.status(200).json({message:"admin data",response})
    }
    catch(err){
    res.status(500).json("error",err)
    }
}

//update user
exports.updateuserprofile=async(req,res)=>{
    console.log(req.body);
    const{username,bio,password,profile}=req.body
    //get email:req.file
    const email=req.payload
    //get role
    const role=req.role
    //updated profilephoto:req.file

    const uploadedprofile=req.file?req.file.filename:profile

    try{
            const updatedUser=await User.findOneAndUpdate({email},{username,email,password,profile:uploadedprofile,bio,role},{new:true})
            await updatedUser.save()
             res.status(200).json({message:"profile updatedsuccessfully",updatedUser})
       
    }
    catch(err){
        res.status(500).json("server error"+err)
    }
    
}

//get user details

exports.getUser=async(req,res)=>{
    const email=req.payload
    try{
       const response=await User.findOne({email})
       res.status(200).json({message:"user data",response})
    }
    catch(err){
    res.status(500).json("error",err)
    }
}