// src/services/allAPIs.js

import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// ==================== AUTH ====================

// Register
export const registerUserAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${serverURL}/api/register`,
    reqBody,
    {}
  );
};

// Login
export const loginUserAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${serverURL}/api/login`,
    reqBody,
    {}
  );
};

// Google Login
export const googleloginUserAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${serverURL}/api/google-login`,
    reqBody,
    {}
  );
};

// ==================== BOOKS ====================

// Add Book (Admin)
export const addbookAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "POST",
    `${serverURL}/api/addBook`,
    reqBody,
    reqHeader
  );
};

// Get All Books (Search)
export const getAllBooksAPI = async (searchKey = "", reqHeader) => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/getbooks?search=${searchKey}`,
    {},
    reqHeader
  );
};

// Home Books
export const getHomeBooksAPI = async () => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/gethomebook`,
    {},
    {}
  );
};

// View Single Book
export const viewBookAPI = async (id, reqHeader) => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/getbook/${id}`,
    {},
    reqHeader
  );
};

// ==================== ADMIN ====================

// Get All Users
export const getAllUsersAPI = async (reqHeader) => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/getusers`,
    {},
    reqHeader
  );
};

// Get All Books (Admin)
export const getBooksadminapi = async (reqHeader) => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/getallbookadmin`,
    {},
    reqHeader
  );
};

// Update Admin Profile
export const updateprofileAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "PUT",
    `${serverURL}/api/update-admin`,
    reqBody,
    reqHeader
  );
};

// Get Admin
export const getadminAPI = async (reqHeader) => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/getadmin`,
    {},
    reqHeader
  );
};

// ==================== USER ====================

// Get User
export const getuserAPI = async (reqHeader) => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/getuser`,
    {},
    reqHeader
  );
};

// Update User Profile
export const edituserprofileAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "PUT",
    `${serverURL}/api/update-user`,
    reqBody,
    reqHeader
  );
};

// ==================== PAYMENT ====================

// Payment (UPI / Stripe)
export const makepaymentAPI = (reqBody, reqHeader) => {
  return commonAPI(
    "POST",
    `${serverURL}/api/makepayment`,
    reqBody,
    reqHeader
  );
};
