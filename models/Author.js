import mongoose from "mongoose";

const authorSchema = mongoose.Schema({
    name : {
        type : String ,
        required : true , 
        unique : true
    }    
} )

export default mongoose.model("Author", authorSchema);