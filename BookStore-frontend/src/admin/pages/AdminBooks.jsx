import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { getAllUsersAPI, getBooksadminapi } from '../../services/allAPIs';

function AdminBooks() {
   const[token,setToken]=useState('')
   const[user,setuser]=useState(null)
  const[books,setBooks]=useState(null)
     useEffect(()=>{
    const admintoken=sessionStorage.getItem('token')
    console.log(admintoken);
    
    if(admintoken){
      setToken(admintoken)
    }    
  },[])
  
   const displayallusers = async () => {
  try {
     const reqHeader = {
        Authorization: `Bearer ${token}`
      }

    const response = await getAllUsersAPI(reqHeader);
    console.log(response);
    setuser(response.data.response)
  } catch (err) {
    console.log("ERROR", err);
  }
};
   const displayallbooks = async () => {
  try {
     const reqHeader = {
        Authorization: `Bearer ${token}`
      }

    const response = await getBooksadminapi(reqHeader);
    console.log(response);
    setBooks(response.data.response)
  } catch (err) {
    console.log("ERROR", err);
  }
};




  useEffect(()=>{
    if(token){
    displayallusers()
    displayallbooks()
    }
  },[token])
  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div className="flex  ...">
            <div className="w-64  ...">
              <AdminSideBar />
            </div>
            <div className="w-2/3 ...">
              <div>
                <h1 className='text-center text-2xl my-5'> All books</h1>
                <div className="ps-10">
                  <Tabs aria-label="Full width tabs" variant="fullWidth">
                    <TabItem active title="BookList" icon={HiUserCircle}>

                    <div className="flex flex-wrap gap-6 justify-center">
                {books ? 
                 books.map(item => (
               <div className="basis-2xs" key={item._id}>
                  <Card className="w-64 shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105 m-5 bg-gradient-to-r from-amber-50 to-yellow-100 border border-amber-200">
        
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="rounded-lg mx-auto mb-3 h-40 object-cover"/>
                <div className="text-center">
                  <h5 className="font-bold text-lg tracking-tight text-gray-900 mb-2">
                    {item.title}
                  </h5>
                  <p className="text-sm text-gray-600 italic">{item.language}</p>

                  <div className="mt-3">
                    <span className="text-green-600 font-semibold text-md">
                      ₹{item.price}
                    </span>
                    <span className="line-through text-gray-500 ml-2">
                      ₹{item.dprice}
                    </span>
                    <span className="ml-2 text-red-500 font-bold">20% OFF</span>
                  </div>
                      </div>
                    </Card>
                  </div>
                ))
                   : (
                    "api error"
                  )}
                </div>
                    </TabItem>
                    <TabItem title="Users" icon={MdDashboard}>
                      <div class="flex flex-wrap ">
                       
                    {
                      user ? user.map(item => (
                        <div className="basis-2xs" key={item._id}>
                          <Card className="flex justify-evenly w-55 m-5 !bg-amber-50">
                            
                            <div className="basis-4xs">
                              <p className='text-center'>ID : {item._id}</p>
                              <img 
                                src={item.profile || "https://png.pngtree.com/png-clipart/20191121/original/pngtree-user-icon-isolated-on-abstract-background-png-image_5150068.jpg"} 
                                className="rounded-full ml-15" 
                                width="50px" 
                                alt={item.username} 
                              />
                            </div>

                            <div className="basis-4xs">
                              <h5 className="font-bold tracking-tight text-gray-900 text-center">
                                {item.username}
                              </h5>
                              <h6 className='text-center'>{item.email}</h6>
                            </div>

                          </Card>
                        </div>
                      )) : "api error"
                    }
                       
                     
                      </div>
                    </TabItem>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminBooks
