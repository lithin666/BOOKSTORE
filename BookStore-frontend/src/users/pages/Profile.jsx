import React from 'react'
import Header from '../components/Header'
import { Button } from 'flowbite-react'
import EditProfile from '../components/EditProfile'
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { Card } from "flowbite-react";
import BookStoreFooter from '../../components/BookStoreFooter';
import { useState } from 'react';
import { useEffect } from 'react';
import { addbookAPI } from '../../services/allAPIs';
// import { PhotoIcon, UserCircleIcon } from '@heroicons/react/24/solid'
// import { ChevronDownIcon } from '@heroicons/react/16/solid'
function Profile() {
  const[token,setToken]=useState('')
  const[userdetails,setUserdetails]=useState({})
  const[bookDetails,setBookDetails]=useState({
    title:"", author:"",noofpages:"", imageUrl:"",price:"",dprice:"",abstract:"",publisher:"",language:"",isbn:"", category:"",UploadedImages:[]
  })
  //create a image assign a image url
  const[preview,setPreview]=useState('')
  //to hold coverted image urls
  const[previewlist,setPreviewList]=useState([])
  useEffect(()=>{
     const userToken=sessionStorage.getItem("token")
     const userData=JSON.parse(sessionStorage.getItem('userDetails'))
  
     if(userToken){
       setToken(userToken)
       setUserdetails(userData)
     }
   },[token])

  const handleUpload=(e)=>{
    console.log(e.target.files[0]);//upload image as a file  like filename.jpg
    ////3 files uploaded in an array
    //bookDetails.UploadedImages usrd for :without removing the previous one
     let imageArray=bookDetails.UploadedImages
     imageArray.push(e.target.files[0])
     setBookDetails({...bookDetails,UploadedImages:imageArray})
    //  console.log(imageArray);
    //////convert image into url
    const url=URL.createObjectURL(e.target.files[0])
    console.log(url);
    ///used to display book on the form
    setPreview(url)
    //create a new array to hold image urls
    let imageList=previewlist
    imageList.push(url)
    setPreviewList(imageList)
    console.log(previewlist);
    
  }

  const handleAddBook=async()=>{
    console.log(bookDetails);
    const{title, author,noofpages, imageUrl,price,dprice,abstract,publisher,language,isbn, category,UploadedImages}=bookDetails

    if(!title|| !author||!noofpages||!imageUrl||!price||!dprice||!abstract||!publisher||!language||!isbn||!category||UploadedImages.length===0){
      alert("please fill the form")
    }
    else{
      //api call
      //header
      const reqHeader={
        Authorization:`Bearer ${token}`
      }
      //body
      //used to upload all form data
      const reqBody=new FormData()
      for(let key in bookDetails){
        if(key!=='UploadedImages'){
          reqBody.append(key,bookDetails[key])
        }
        else{
          bookDetails.UploadedImages.forEach(item=>(
            reqBody.append('UploadedImages',item)
          ))
        }
      }
      //AXIOS CALL
      try{
        const result=await addbookAPI(reqBody,reqHeader)
        console.log(result);
        if(result.status==200){
          alert(result.data.message)
        }
        else if(result.status==402){
           alert(result.response.data)
        }
        else{
          alert("server error")
        }
      }
      catch(err){
        console.log("ERROR"+err);
        
      }
    }
  }

 
  return (
    <div>
        <Header/>
        <div className='bg-amber-50 mt-40' >
          <div className='bg-amber-950 pt-32 pb-16 mt-40 relative'>
                <div className='absolute -top-24 left-24 p-2 bg-amber-50 border-2 border-amber-50 rounded-full'>
                 
                  {
                    token?
                    <img src={userdetails.profile} alt=""  className='rounded-full shadow-2xl ' width={'160px'}/>
                    :
                   <img src="https://wallpapers.com/images/hd/professional-profile-pictures-1080-x-1080-460wjhrkbwdcp1ig.jpg" alt="" referrerPolicy='no-referrer' width={'50px'} className='rounded-full'/>
                  }
                </div>
                <div className="flex flex-row justify-between">
  <div className="flex ">
     <h1 className='text-center ms-25 text-amber-50 font-bold text-3xl'>{userdetails.username}</h1>
     <img src="https://static.vecteezy.com/system/resources/previews/022/935/713/original/blue-checkmark-icon-approved-free-png.png" width={'45px'} alt="" />
  </div>
  <div className="">
 <EditProfile/>
  </div>
</div>
                
          </div>
         

        </div>

        <section>
           <section className='px-30 py-5 h-screen '>
          <div className="overflow-x-auto bg-amber-950 p-5 text-amber-50 rounded shadow">
      <Tabs aria-label="Full width tabs" variant="fullWidth">
        <TabItem active title="Sell Book" icon={HiUserCircle}>
              <form>
      <div className="space-y-12">
       
        <div className="border-b border-white/10 pb-12">
          <h2 className="text-base/7 font-semibold text-white">Book Information</h2>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-3">
             
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,title:e.target.value})}
                placeholder='title'
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
               
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,author:e.target.value})}
                placeholder='Author'
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
               
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,noofpages:e.target.value})}
                 placeholder='noofpages'
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,imageUrl:e.target.value})}
                placeholder=' imageUrl'
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,price:e.target.value})}
                placeholder='price'
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
             
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,dprice:e.target.value})}
                 placeholder='dprice'
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
               <div className="col-span-full">
           
              <div className="mt-2">
                <textarea
                onChange={(e)=>setBookDetails({...bookDetails,abstract:e.target.value})}
                placeholder='abstract'
                  id="about"
                  name="about"
                  rows={3}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                  defaultValue={''}
                />
              </div>
            </div>
              
            </div>

            <div className="sm:col-span-3">
             
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,publisher:e.target.value})}
                placeholder='publisher'
                  id="last-name"
                  name="last-name"
                  type="text"
                  autoComplete="family-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              
            
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,language:e.target.value})}
                placeholder='language'
                  id="last-name"
                  name="last-name"
                  type="text"
                  autoComplete="family-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,isbn:e.target.value})}
                placeholder='isbn'
                  id="last-name"
                  name="last-name"
                  type="text"
                  autoComplete="family-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
             
              <div className="mt-2">
                <input
                onChange={(e)=>setBookDetails({...bookDetails,category:e.target.value})}
                placeholder='category'
                  id="last-name"
                  name="last-name"
                  type="text"
                  autoComplete="family-name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              <div className='ms-40 mt-4'>
                 <label htmlFor="imgfile" >
                <input id='imgfile' type="file" hidden onChange={(e)=>handleUpload(e)} />
                {
                  preview?
                  <div>
                  <div className='flex'>
                  {/* <img src={preview} width={'80px'} alt=""  /> */}
                  {previewlist.length<3?
                   <img src="https://th.bing.com/th/id/OIP.DIlfHjT6nR7WWHjK2l-FjAHaHa?w=196&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt=""  className='ms-10' width={'60px'} height={'20px'}/>
                    :""
                  }
                   </div>
                   <div className='flex items-center justify-evenly flex-wrap mt-10'>
                  {
                    previewlist&&previewlist.map(item=>(
                      <img src={item} alt=""  width={'100px'} height={'100px'}/>
                    ))

                  }
                  </div>
                  
                  </div>
                  :
                 <img src="https://cdn1.iconfinder.com/data/icons/round-vol-4/512/uploading-512.png" width={'200px'} alt="" />

                }
              </label>
              </div>
            </div>
           
             
         
          </div>
        </div>

        
      </div>

      <div className="mt-6 flex items-center justify-end gap-x-6">
        <button type="button" className="text-sm/6 font-semibold text-white">
          Cancel
        </button>
        <button
        onClick={handleAddBook}
          type="button"
          className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Save
        </button>
      </div>
    </form>
        </TabItem>
        <TabItem title="Book Status" icon={MdDashboard} >
            <Card href="#" className=" w-full ">
              <div className='flex justify-evenly'> 
                <div>
                  <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Noteworthy technology acquisitions 2021
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
      </p>

      status 
              </div>
              <div>
     <img src="https://tse1.mm.bing.net/th/id/OIP.ntqPvGciO4KeXC1ve8cImgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" width={'200px'} alt="" />
              </div>
              </div>
              
      
     
    </Card>
        </TabItem>
        <TabItem title="Purchase History" icon={HiAdjustments}>
          <Card href="#" className=" w-full ">
              <div className='flex justify-evenly'> 
                <div>
                  <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Noteworthy technology acquisitions 2021
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
      </p>

      status 
              </div>
              <div>
     <img src="https://tse1.mm.bing.net/th/id/OIP.ntqPvGciO4KeXC1ve8cImgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" width={'200px'} alt="" />
              </div>
              </div>
              
      
     
    </Card>
        </TabItem>
       
      </Tabs>
    </div>
        {/* <div className="flex flex-row my-5">
  <div className="basis-2xs">
    <Button></Button>
  </div>
  <div className="basis-2xs">
     <Button></Button>
  </div>
  <div className="basis-2xs">
     <Button></Button>
  </div>

</div> */}
      </section>
        </section>
        <BookStoreFooter/>
    </div>
  )
}

export default Profile
