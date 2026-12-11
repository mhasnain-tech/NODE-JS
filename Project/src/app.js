// import express from 'express';
// import dotenv from 'dotenv'
// import { errorMiddleWare } from './middleware/middleware.js';
// import { userRoutes } from './routes/userRoutes.js';
// import connectDB from './db/connectDB.js' 
// import { authRoutes } from './routes/authRoutes.js';

// dotenv.config()

// const app = express();
// const PORT = process.env.PORT || 3000;

// // body parser middleware
// app.use(express.json());


// // user routes 
// app.use("/api/users" , userRoutes)


// // auth routes 
// app.use("/api/auth" , authRoutes)

// app.listen(PORT , () => {
//     console.log(`Server Is Listening on Port ${PORT}`);
//     connectDB()
// })

// app.use(errorMiddleWare)





// REPEAT 

// import express from 'express';
// import { authRoutes } from './routes/authRoutes.js';
// import { userRoutes } from './routes/userRoutes.js';
// import { errorMiddleWare } from './middleware/middleware.js';
// import connectDB from './db/connectDB.js';


// const app = express();
// const PORT = process.env.PORT || 3000;


// // middleWare 
// app.use(express.json());


// // user routes 
// app.use("/api/users" , userRoutes)


// // auth routes 
// app.use("/api/auth" , authRoutes) 


// app.listen(PORT , () => {
//     console.log(`Server is listening on Port ${PORT}`);
//     connectDB()
// })


// app.use(errorMiddleWare)





import express from 'express';
import dotenv from 'dotenv';
import { userRoutes } from './routes/userRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { errorMiddleWare } from './middleware/middleware.js';
import connectDB from './db/connectDB.js';
import { productRoutes } from './routes/productRoutes.js';
import cors from 'cors'


dotenv.config();
const app = express();
const PORT = process.env.PORT

app.use(express.json());
app.use(cors("*"))


app.get("/",(req,res) => {
    res.send("Hello World!")
})
// user routes 
app.use("/api/users", userRoutes)

// auth Routes 

app.use("/api/auth",authRoutes)

// product route 
app.use("/api/products",productRoutes)

// app.listen(PORT , () => {
//     console.log(`Server is Listening on Port ${PORT}`);
//     connectDB()
// })

app.use(errorMiddleWare)

export default app