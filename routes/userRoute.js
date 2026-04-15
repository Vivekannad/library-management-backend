import express from "express";
import { loginHandler } from "../controllers/usercontroller.js";
const userRouter = express.Router();


userRouter.post("/login" , loginHandler);



export {userRouter};