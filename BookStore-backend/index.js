
require('dotenv').config() //used for acess .env contained data

const express=require('express')
 require('./config/db')

 const router=require('./Router/route')
const cors=require('cors')

// const applicationMiddleware = require('./middlewares/applicationMiddleware')

const bookstoreserver=express()

bookstoreserver.use(cors())
bookstoreserver.use(express.json()) //parse data json to js

// bookstoreserver.use(applicationMiddleware)

bookstoreserver.use(router)

//for file uploading
bookstoreserver.use('/uploads',express.static('./uploads'))

const PORT=3000 || process.env.PORT

bookstoreserver.get('/',(req,res)=>{
    res.send("bookstore server started")
})

bookstoreserver.listen(PORT,()=>{
    console.log(`bookstore server run on port ${PORT}`);
    
})