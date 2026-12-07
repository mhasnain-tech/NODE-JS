import mongoose from "mongoose";


const connectDB = async() => {
try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MOGNO DB IS CONNECTED!");
    
} catch (error) {
    console.log(error.message);
    
}
}

export default connectDB