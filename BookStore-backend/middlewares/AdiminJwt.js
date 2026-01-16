const jwt = require('jsonwebtoken')

const adminjwtMiddleware=(req,res,next)=>{
    console.log("inside Jwt middleware");
    console.log(req.headers.authorization.slice(7));
    
    try{
        const token=req.headers.authorization.slice(7)
        const jwtVerification = jwt.verify(token,process.env.jwtKey)
        console.log(jwtVerification);
        req.payload=jwtVerification.userMail
        req.role=jwtVerification.role
        if(jwtVerification.role=="Admin"){
        next();
        }
         else {
         res.status(403).json("Authorization faild only for admin");

        }
    }
    catch(err){
        
       res.status(500).json("Authentication error",err)
    }

    
}
module.exports=adminjwtMiddleware