import express from "express";
import dotenv from "dotenv";
import { authRoutes } from "./routes/authRoutes.js";
import connectDB from "./db/connectDB.js";
import cors from "cors"

dotenv.config()
const app = express();
const PORT = process.env.PORT

// middleware 

const corsOptions = {
    origin: [
      'http://localhost:5173',
      'https://vercel.app'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
  };


  // 2. Preflight OPTIONS requests ko foran jawab dene ke liye
app.use(cors(corsOptions));
app.options('/{*splat}', cors(corsOptions));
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


module.exports = app;