import express from "express" ; 
const app = express();
import { configDotenv } from "dotenv";
import { adminRouter } from "./routes/adminRoute.js";
import { authMiddleware } from "./middlewares/authMiddleware.js";
import { userRouter } from "./routes/userRoute.js";
import connection from "./db/connection.js";
import { restrictTo } from "./middlewares/restrictToMiddleware.js";
import { memberRouter } from "./routes/memberRoute.js";
configDotenv();


const PORT = 5000;

connection();

app.use(express.json());

app.use("/auth/user" , userRouter ) 

app.use("/admin" , authMiddleware , restrictTo(["admin"]) ,  adminRouter)

app.use("/member" , authMiddleware , restrictTo(["member"]) ,   memberRouter);


app.listen(PORT , () => {
    console.log("Running on PORT " + PORT);
})