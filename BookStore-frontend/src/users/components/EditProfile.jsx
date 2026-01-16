
import React, { use, useEffect } from 'react'
import { Button, Drawer, DrawerHeader, DrawerItems, Label, Textarea, TextInput } from "flowbite-react";
import { useState } from "react";
import { HiEnvelope } from "react-icons/hi2";
import { FaUserEdit } from "react-icons/fa";
import { edituserprofileAPI, getuserAPI } from '../../services/allAPIs';
import { serverURL } from '../../services/serverURL';
function EditProfile() {
  const [isOpen, setIsOpen] = useState(false);
   const[token,setToken]=useState('')
   const[preview,setpreview]=useState("")
   const[userdetails,setUserdetails]=useState({username:"",password:"",bio:"",profile:""})
   useEffect(()=>{
    const usertoken=sessionStorage.getItem('token')
    if(usertoken){
      setToken(usertoken)
      getuseerdata()
    }
   },[token])
    const handleupload=async(e)=>{
      console.log(e.target.files[0]);

      const url=URL.createObjectURL(e.target.files[0])
      console.log(url);

      setpreview(url)
      
      setUserdetails({...userdetails,profile:e.target.files[0]})
    }

   const handlesubmit=async(e)=>{
    e.preventDefault()
    console.log(userdetails);
    const{username,profile,bio,password}=userdetails
    try{
      const reqHeader={
        Authorization:`Bearer ${token}`
      }

      const reqBody=new FormData()

      for(let key in userdetails){
        reqBody.append(key,userdetails[key])
      }
      const response=await edituserprofileAPI(reqBody,reqHeader)
      console.log(response);
      alert(response.data.message)
    }
    catch(err){
      console.log("error"+err);
      
    }
   }


   const getuseerdata=async()=>{
      const reqHeader={
       Authorization:`Bearer ${token}`
     }
     try{
    
       const response=await getuserAPI(reqHeader)
       console.log(response);
       setUserdetails(response.data.response)
       
     }
     catch(err){
      console.log(err); 
     }
   }

  const handleClose = () => setIsOpen(false);
  return (
    <div>
    
   <Button onClick={() => setIsOpen(true)}   className='me-35 !bg-amber-950 border-2'><FaUserEdit /></Button>
   
      <Drawer open={isOpen} onClose={handleClose} className='!bg-amber-950'>
        <DrawerHeader title="Update Profile"  />
        <FaUserEdit className='text-amber-950'/>
        <DrawerItems>
          <form action="#">
             <div className="relative w-28 h-28 mb-6">
        <label htmlFor="uploading" className="cursor-pointer">
          <input onChange={(e)=>handleupload(e)} type="file" id="uploading"name="uploading" hidden/>
              <img src={preview?preview:`${serverURL}/uploads/${userdetails?.profile}`} alt="Profile"
                className="w-full h-full rounded-full object-cover border border-gray-300"/>
              <div className="absolute bottom-2 right-2 bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition">
                ✏️
              </div>
            </label>
          </div>
            <div className="mb-6 mt-3">
              <Label className="mb-2 block">
                Your Name
              </Label>
              <TextInput value={userdetails?.username} onChange={(e)=>setUserdetails({...userdetails,username:e.target.value})}  placeholder="Name" type="text" style={{backgroundColor:'wheat',color:"black"}}/>
            </div>
            <div className="mb-6">
              <Label  htmlFor="subject" className="mb-2 block">
                Password
              </Label>
              <TextInput value={userdetails?.password} onChange={(e)=>setUserdetails({...userdetails,password:e.target.value})} id="subject" type='password' name="subject" style={{backgroundColor:'wheat',color:"black"}} />
            </div>
             <div className="mb-6">
              <Label htmlFor="subject" className="mb-2 block">
               bio
              </Label>
              <TextInput value={userdetails?.bio} onChange={(e)=>setUserdetails({...userdetails,bio:e.target.value})} id="subject" type='text' name="subject" style={{backgroundColor:'wheat',color:"black"}} />
            </div>
            {/* <div className="mb-6">
              <Label htmlFor="message" className="mb-2 block">
                Designation 
              </Label>
              <Textarea id="message" name="message" placeholder="Book Store User" rows={4} style={{backgroundColor:'wheat'}} />
            </div> */}
            <div className="mb-6 flex justify-evenly">
              <Button onClick={handlesubmit} type="submit" className='!text-amber-950 !bg-amber-50'>
               Update 
              </Button>
               <Button type="submit" className='!text-amber-950 !bg-amber-50' >
            Reset
              </Button>
            </div>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <a href="mailto:info@company.com" className="hover:underline">
                fadedInk.com
              </a>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <a href="tel:2124567890" className="hover:underline">
                +91 212-456-7890
              </a>
            </p>
          </form>
        </DrawerItems>
      </Drawer>

      
    </div>
  )
}

export default EditProfile
