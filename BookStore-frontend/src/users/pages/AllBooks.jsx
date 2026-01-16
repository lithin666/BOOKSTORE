import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { getAllBooksAPI } from '../../services/allAPIs';
import { useContext } from 'react';
import { searchContext } from '../../context/SearchContextShare';
function AllBooks() {

  const{searchKey,setSearchKey}=useContext(searchContext)
  console.log(searchKey);
  
  const[token,setToken]=useState('')
  const[allbooks,setAllbooks]=useState([])
  const[tempData,setTempdata]=useState([])
  
  const viewAllbooks=async(searchKey)=>{
    try{
      const reqHeader={
        Authorization:`Bearer ${token}`
      }
      const response=await getAllBooksAPI(searchKey,reqHeader)
      console.log(response);
      setAllbooks(response.data.allBooks)
      setTempdata(response.data.allBooks)
    }
    catch(err){
      console.log("ERROR",err);
      
    }
  }
  
  const handlefilter=(value)=>{
    console.log(value);
    console.log(tempData.filter(item=>item.category==value));
    setAllbooks(tempData.filter(item=>(item.category).toLowerCase().trim()==value.toLowerCase().trim()));
    
  }
  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
    viewAllbooks(searchKey)
  },[token,searchKey])
  
  return (
    <>
   <Header/>
   {token?<div>
   <h1 className='text-center mt-20 mb-5 text-4xl'>Collections</h1>
   <section className='flex justify-center items-center'>
            
    <input type="text" onChange={(e)=>setSearchKey(e.target.value)} placeholder='Search'  className='rounded-lg me-3' /> <Button className='!bg-amber-950'>Search</Button>
   </section>
   <section className='p-20'>
            <div class="flex ...">
  
  <div class="w-64 flex-none ...">
      <h1>Filters</h1>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("LiteraryFiction")} name="fltr" id="" />
        <label htmlFor=""> LiteraryFiction</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("Philosophy")} name="fltr" id="" />
        <label htmlFor=""> Philosophy</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("Thriller")} name="fltr" id="" />
        <label htmlFor="">Thriller</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("Romance")} name="fltr" id="" />
        <label htmlFor=""> Romance</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("Horror")} name="fltr" id="" />
        <label htmlFor=""> Horror</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter( "Auto/Biography")} name="fltr" id="" />
        <label htmlFor=""> Auto/Biography</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("Self-Help")} name="fltr" id="" />
        <label htmlFor=""> Self-Help</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter("Politics")} name="fltr" id="" />
        <label htmlFor=""> Politics</label>
      </div>

     
 <div className='my-3'>
        <input type="radio" onClick={()=>handlefilter( "No-filter")} name="fltr" id="" />
        <label htmlFor=""> No-filter</label>
      </div>
  </div>

  <div class="flex-1 ...">
      <div className='flex flex-wrap justify-evenly items-center'>
       
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
     {
      allbooks.length>0?
      allbooks.map(item=>(
        <Link to={`/viewBook/${item._id}`}>
         <Card
      className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
      imgAlt="Meaningful alt text for an image that is not purely decorative"
      style={{
        height:'450px',
        backgroundColor:'wheat'
      }}  
    >
      <img src={item.imageUrl} style={{height:'300px',width:'300px'}}  alt="" />
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
       {item.title}
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
       {item.abstract}
      </p>
      <p className="font-normal text-gray-700 dark:text-gray-400">
       {item.price}
      </p>
    </Card>
      </Link>
      ))
      :"API ERROR"
     }
     </div>
       
          
   
      </div>

  </div>
</div>
   </section>
     </div>:
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100">
      
      {/* Card */}
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md text-center">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 flex items-center justify-center rounded-full bg-indigo-100">
            <span className="text-4xl">🔒</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Access Restricted
        </h1>

        {/* Description */}
        <p className="text-gray-500 mb-8">
          You need to be logged in to view this page.
          Please sign in to continue.
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          <Link to="/login">
            <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition">
              Login
            </button>
          </Link>

          <Link to="/">
            <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition">
              Back to Home
            </button>
          </Link>
        </div>

      </div>
    </div>}
   <BookStoreFooter/>
    </>
  )
}

export default AllBooks
