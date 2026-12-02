import express from 'express'
import connectDb from './db/connectDb.js';
import dotenv from "dotenv"
import cors from "cors"
import authRoutes from './routes/authRoutes.js';
import { getAllUsersController } from './controllers/authController.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config()
const app = express();
const PORT = process.env.PORT || 5500

app.use(express.json())
app.use(cors("*"))

app.get("/api/health" , (req,res) => {
    res.json({
        status : true,
        message : "chuppa"
    })
})

// routes 
app.use("/api/auth" , authRoutes)
app.use("/api/users" , userRoutes)


app.listen(PORT , () => {
    console.log(`Server Is Listening on Port ${PORT}`);
    connectDb()
    
})