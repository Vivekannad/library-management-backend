import express from "express";
import { borrowBookHandler, getActiveBorrowHistory, getAllBorrowsHandler, getFineHandler, returnBookHandler, searchBookHandler } from "../controllers/memberBookController.js";
import { getAllBooksHandler, getBookHandler } from "../controllers/BookController.js";
const memberRouter = express.Router();


memberRouter.get("/book" , getAllBooksHandler);


memberRouter.get("/book/borrowHistory" , getAllBorrowsHandler);


memberRouter.get("/book/borrow" , getActiveBorrowHistory);


memberRouter.post("/book/search" , searchBookHandler);


memberRouter.get("/book/fine" , getFineHandler);


memberRouter.get("/book/:id" , getBookHandler);


memberRouter.post("/book/borrow/:id" , borrowBookHandler);


memberRouter.post("/book/return/:id" ,  returnBookHandler);


export {memberRouter};