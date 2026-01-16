//import multer
const multer=require('multer')

//create diskstorage and file name

const storage=multer.diskStorage({
    //path to store file
    destination:(req,file,cb)=>{
        cb(null,'./uploads')
    },
    //the name which file shoud be stored
    filename:(req,file,cb)=>{
        cb(null,`IMG-${file.originalname}`)
    }
});
const fileFilter=(req,file,cb)=>{
    if(file.mimetype=='image/png'||file.mimetype=='image/jpeg'||file.mimetype=='image/jpg'){
        cb(null,true)
    }
    else{
        cb(null,false)
        return  cb(new Error("only accept png jpg or jpeg format"))
    }
}

const multerConfig=multer({
    storage,
    fileFilter
})

module.exports=multerConfig