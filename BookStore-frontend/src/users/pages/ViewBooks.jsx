import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { useParams } from 'react-router-dom'
import { makepaymentAPI, viewBookAPI } from '../../services/allAPIs'
import { loadStripe } from '@stripe/stripe-js'

function ViewBooks() {

  const { id } = useParams()
  const [token, setToken] = useState('')
  const [book, setBook] = useState([])

  // 🔹 Fetch single book
  const viewBook = async (id, token) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const response = await viewBookAPI(id, reqHeader)
      setBook([response.data.bookdetails])
    } catch (err) {
      console.error("View book error:", err)
    }
  }

  // 🔹 Stripe payment
const makepayment = async () => {
  try {
    const bookdata = book[0]
    if (!bookdata) {
      alert("Book data not loaded")
      return
    }

    const stripe = await loadStripe(
      'pk_test_51Spm1nRthvS5ZFNp48GCaUlLLaWa4af7anDwkazMne7NSOqIKQJPxlw0tWYltXygemE5USRWPAV5fvjREcB8aMN000HcIm8yXn'
    )

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }

    // ✅ send ONLY bookId
    const reqBody = {
      bookId: bookdata._id
    }

    const response = await makepaymentAPI(reqBody, reqHeader)
    console.log("Payment response:", response)

   const checkoutUrl = response?.data?.checkoutUrl;

if (!checkoutUrl) {
  alert("Stripe checkout URL missing");
  return;
}

//  NEW Stripe way
window.location.href = checkoutUrl;

  } catch (err) {
    console.error("Payment error:", err)
  }
}


  //  Get token
  useEffect(() => {
    const usertoken = sessionStorage.getItem('token')
    if (usertoken) {
      setToken(usertoken)
    }
  }, [])

  //  Load book after token is ready
  useEffect(() => {
    if (token) {
      viewBook(id, token)
    }
  }, [token, id])

  return (
    <div>
      <Header />

      {book.length > 0 ? (
        book.map(item => (
          <div key={item._id} className="flex justify-center p-10">
            <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-xl overflow-hidden w-full max-w-4xl">

              {/* Image */}
              <div className="md:w-1/3">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="md:w-2/3 p-6 flex flex-col justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">
                    {item.title}
                  </h1>
                  <h3 className="text-lg text-gray-600 mb-1">
                    Author: {item.author}
                  </h3>
                  <h4 className="text-lg font-semibold text-indigo-600 mb-4">
                    Price: ₹{item.price}
                  </h4>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {item.abstract}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <Button color="light">
                    Back
                  </Button>
                  <Button
                    onClick={makepayment}
                    className="bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Buy
                  </Button>
                </div>
              </div>

            </div>
          </div>
        ))
      ) : (
        <p className="text-center mt-10">Loading book...</p>
      )}

      <BookStoreFooter />
    </div>
  )
}

export default ViewBooks
