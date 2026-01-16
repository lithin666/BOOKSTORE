const express=require('express')

const userController=require('../controllers/userController')
const bookController=require('../controllers/bookController')
const jwtMiddleware=require('../middlewares/jwtMiddleware')
const multerMiddleware=require('../middlewares/multerMiddleware')
const adminjwtMiddleware=require('../middlewares/AdiminJwt')
const router=express.Router()


router.post('/api/register',userController.userRegister)

router.post('/api/login',userController.userLogin)

router.post('/api/google-login',userController.Googlelogin)
//add book
router.post('/api/addBook',jwtMiddleware,multerMiddleware.array('UploadedImages',3),bookController.addBook)

//getbooks
router.get('/api/getbooks',jwtMiddleware,bookController.getBooks)

//homebook

router.get('/api/gethomebook',bookController.gethomebook)

//get book details

router.get('/api/getbook/:id',jwtMiddleware,bookController.viewbookdetails)

//ger all users
router.get('/api/getusers',adminjwtMiddleware,userController.admingetalluser)


//get book details for admin
router.get('/api/getallbookadmin',adminjwtMiddleware,bookController.getallbookadmin)

//updare profile
router.put('/api/update-admin',adminjwtMiddleware,multerMiddleware.single('profile'),userController.updateadminprofile)

//get admin
router.get('/api/getadmin',adminjwtMiddleware,userController.getAdmin)

// update user profile
router.put('/api/update-profile',jwtMiddleware,multerMiddleware.single('profile'),userController.updateuserprofile)

//get user
router.get('/api/getuser',jwtMiddleware,userController.getUser)

//update profile
router.put('/api/update-user',jwtMiddleware,multerMiddleware.single('profile'),userController.updateuserprofile)

router.post(
  '/api/makepayment',
  jwtMiddleware,
  bookController.buyBook
);




module.exports=router