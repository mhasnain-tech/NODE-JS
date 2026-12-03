import express from "express";
import dotenv from "dotenv";
import { authRoutes } from "./routes/authRoutes.js";
import connectDB from "./db/connectDB.js";
import cors from "cors"

dotenv.config()
const app = express();
const PORT = process.env.PORT

// middleware 

app.use(cors({
  origin: true, // Yeh har origin (localhost aur saare Vercel preview links) ko automatic allow kar dega
  credentials: true
}));

app.use(express.json());


app.use((req, res, next) => {
    if (req.headers['access-control-request-private-network']) {
      res.setHeader('Access-Control-Allow-Private-Network', 'true');
    }
    next();
  });

// routes || api
app.use("/api/auth" , authRoutes)

app.listen(PORT , () => {
    console.log(`Server Is Listening on Port ${PORT}`);
    connectDB()
})