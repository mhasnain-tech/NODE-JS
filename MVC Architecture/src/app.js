// // import express from "express";
// // import authRoutes from "./routes/authRoutes.js";
// // import dotenv from 'dotenv'
// // import connectDb from "./db/database.js";



// // dotenv.config()
// // const app = express();
// // const PORT  = process.env.PORT || 5500;


// // app.use(express.json());
// // app.use((req,res,next) => {
// //     console.log("Mera Middleware");
// //     next()
    
// // })
// // app.get("/api/health" , (req,res) => {

// //     res.status(200).json({
// //         status : "true",
// //         msg : "Health is Good!"
// //     })
// // })


// // // authentication 
// // app.use("/api/auth" , authRoutes)

// // // courses


// // // users


// // app.listen(PORT , () => {
// //     console.log(`Server is listening on Port ${PORT}`);
// //     connectDb()
// // })





// import express from "express"
// import dotenv from 'dotenv';


// dotenv.config()
// const app = express()
// const PORT = process.env.PORT || 5500;

// // middlewares 
// app.use(express.json())
// app.use((req,res,next) => {
//     console.log("First Middleware Is Running!");
//     next()
// })


// // routes 
// app.use("/api/auth" , authRoutes)


// app.listen(PORT , () => {
//     console.log(`Server is listening on Port ${PORT}`);
    
// })






// Just Revision Bro 



import express from 'express';
import dotenv from 'dotenv';
import { authRoutes } from './routes/authRoutes.js';
import connectDb from './db/database.js';
import { getAllUsersController } from './controllers/authController.js';


dotenv.config()
const app = express();
const PORT = process.env.PORT || 5500;
app.use(express.json())



// routes 
app.use("/api/auth" , authRoutes)
app.use("/api/auth" , authRoutes)
app.use("/api/auth/deleteUser" , authRoutes)
app.use("/api/auth/updateUser" , authRoutes)


app.listen(PORT , () => {
    console.log(`Server is listening on Port ${PORT}`);
    connectDb()
})
