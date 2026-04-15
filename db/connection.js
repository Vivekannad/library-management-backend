import mongoose from "mongoose";

const connection = async() => {
    try {
        await mongoose.connect(process.env.CONNECT_URI);
        console.log("Connected Successfully");
    }catch(err) {
        console.log(err.message);
    }
}

export default connection;