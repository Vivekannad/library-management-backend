import express from "express";
import { addNewMemberHandler, removeMemberHandler, viewMembersHandler } from "../controllers/adminAuthController.js";
const adminRouter = express.Router();
import { addBookHandler, deleteBookHandler, updateBookHandler } from "../controllers/adminBookController.js";
import { getAllBooksHandler, getBookHandler, searchBookHandler } from "../controllers/BookController.js";

adminRouter.post("/users/add" ,  addNewMemberHandler);

adminRouter.post("/users/remove" , removeMemberHandler );

adminRouter.get("/users" , viewMembersHandler);

adminRouter.post("/book/add" ,  addBookHandler);

adminRouter.get("/book" , getAllBooksHandler);

adminRouter.post("/book/search" , searchBookHandler);

adminRouter.put("/book/update/:id" ,  updateBookHandler);

adminRouter.delete("/book/delete/:id" , deleteBookHandler);


adminRouter.get("/book/:id" , getBookHandler);

export {adminRouter}