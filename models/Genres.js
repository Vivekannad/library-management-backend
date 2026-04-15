import mongoose from "mongoose";

const genreSchema = mongoose.Schema({
    genre : {
        type : String ,
        required : true , 
        unique : true
    }    
} )

export default mongoose.model("Genre" , genreSchema);