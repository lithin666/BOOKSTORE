const applicationMiddleware=(req,res,next)=>{
    console.log("inside app middleware");
    next()
}

module.exports=applicationMiddleware