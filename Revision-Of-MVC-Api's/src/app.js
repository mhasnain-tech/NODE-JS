import express from 'express';
import dotenv from 'dotenv';
import { authRoutes } from './routes/authRoutes.js';
import connectDB from './db/connectDB.js';



dotenv.config()
const app = express();
const PORT = process.env.PORT || 5500;

app.use(express.json())
app.use("/api/auth" , authRoutes)


app.listen(PORT , () => {
    console.log(`Server is listening on Port ${PORT}`);
    connectDB()
    
})