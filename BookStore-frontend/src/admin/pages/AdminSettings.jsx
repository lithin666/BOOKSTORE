import React, { useEffect } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { useState } from 'react';
import { getadminAPI, updateprofileAPI } from '../../services/allAPIs';
import { serverURL } from '../../services/serverURL';
function AdminSettings() {
   const[token,setToken]=useState('')
    
    useEffect(()=>{
    const admintoken=sessionStorage.getItem('token')
    if(admintoken){
      setToken(admintoken)
      getadmildetails()
    }
  },[token])

  //1 create a state to hold admin details
  const [adminDetails,setadminDetails]=useState({
    username:"",
    password:"",
    bio:"",
    profile:""
  })

  //3 to hold url
  const [preview,setPreview]=useState('')

  const handleUpload=(e)=>{
    //4 file format for uploading image
 console.log(e.target.files[0]);

 // 5 image file to url
 const url = URL.createObjectURL(e.target.files[0])
 console.log(url);

 //6 used to disply book on the form
 setPreview(url)
 
 setadminDetails({...adminDetails,profile:e.target.files[0]})

  }
  const handleUpdate= async()=>{
  console.log(adminDetails);
  const{username,password,bio,profile}=adminDetails
  try{
  //Reqheader

  const reqHeader={
    Authorization:`Bearer ${token}`
  }
  
  const reqBody=new FormData()

  for(let key in adminDetails){
    reqBody.append(key,adminDetails[key])
  }

  const result=await updateprofileAPI(reqBody,reqHeader)
  console.log(result);
  if(result.status==200){
    alert(result.data.message)
  }
  else{
        alert(result.response.data)

  }
  }
  catch(err){
    console.log("error"+err);
    
  }
  }

  const getadmildetails=async()=>{
     const reqHeader={
    Authorization:`Bearer ${token}`
  }
      try{
          const response=await getadminAPI(reqHeader)
          console.log(response);
          setadminDetails(response.data.response)
      }
      catch(err){
        console.log("ERROR"+err);
        
      }
  }





  return (
   <div>
 <div>
<AdminHeader/>
    <section>
          <div class="flex  ...">
  <div class="w-64  ...">
    <AdminSideBar/>
  </div>
  <div class="w-2/3 ...">
   <div>
    <div className="min-h-screen w-full bg-white px-10 py-10">
      <h1 className="text-3xl font-semibold text-center mb-10">Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side - Text */}
        <div className="text-justify text-gray-700 leading-relaxed font-light">
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
            id maxime quia asperiores in cupiditate voluptatum quisquam nemo
            vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
            Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sed neque, facilis?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
            id maxime quia asperiores in cupiditate voluptatum quisquam nemo
            vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
            Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sed neque, facilis, consequatur quos eveniet
            inventore ipsam beatae iure fugiat eligendi quae laborum incidunt eum
            quis, est blanditiis exercitationem velit excepturi?
          </p>
        </div>

        {/* Right Side - Profile Card */}
        <div className="bg-blue-100 p-8 rounded-lg shadow-md flex flex-col items-center">
          {/* Image Section */}
          <div className="relative w-28 h-28 mb-6">
            <label htmlFor="uploading">

              {/*  2 take input values using onchange */}

              <input   onChange={(e)=>handleUpload(e) }  type="file"  name="uploading" id="uploading" hidden/>
              <img 
              src={preview?preview:`${serverURL}/uploads/${adminDetails.profile}`}
              alt="Profile"
              className="w-full h-full rounded-full object-cover border border-gray-300"
            />
            <div id="uploading" className="absolute bottom-2 right-2 bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition">
              ✏️
            </div>
            </label>
          </div>

          {/* Input Fields */}
          <div className="w-full flex flex-col gap-4 mb-6">

           {/*  2 take input values using onchange */}
            <input 
            value={adminDetails.username}
            onChange={(e)=>setadminDetails({...adminDetails,username:e.target.value})}
              type="text"
              placeholder="Admin Name"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
            value={adminDetails.password}
            onChange={(e)=>setadminDetails({...adminDetails,password:e.target.value})}
              type="password"
              placeholder="password"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
          value={adminDetails.bio}
            onChange={(e)=>setadminDetails({...adminDetails,bio:e.target.value})}
              type="text"
              placeholder=" bio"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 w-full justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2 rounded-md transition">
              Reset
            </button>
            {/* 3 set onclick */}
            <button
             onClick={handleUpdate}
             className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-md transition">
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
   </div>
  </div>
</div>
    </section>
    </div>
    </div>
  )
}

export default AdminSettings