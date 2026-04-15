import mongoose from "mongoose";

const borrowSchema = mongoose.Schema({
   book_id : {
      type : mongoose.Schema.Types.ObjectId,
      ref : "Book",
      required : true
   } , 
   user_id :{
      type : mongoose.Schema.Types.ObjectId,
      ref : "User",
      required : true
   } ,
   borrowed_on :{
      type : Date ,
      default : Date.now
   }, 
   due_by : Date ,
   returned_on : {
      type : Date , 
      default : null
   },
   fine : Number
} , {timestamps : true})

export default mongoose.model("Borrow" , borrowSchema)