import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
    title : {
        type: String , 
        required : true
    } , 
    image_url : String ,
    //YYYY-MM-DD
    publishedOn : Date ,
    totalCopies : Number ,
    availableCopies : Number,
    Author : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Author",
        required : true
    }] , 
    Genre : [ {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Genre",
        required : true
    }] 
} , {timestamps : true})

export default mongoose.model("Book" , bookSchema);