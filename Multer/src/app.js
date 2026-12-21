// import express from 'express';
// import multer from 'multer'
// import path, { isAbsolute } from 'path'

// const app = express();
// const PORT = 3000

// // Upload Instance 

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },

//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });

// const videoFileFilter = (req, file, cb) => {
//   const allowedTypes = [
//     "video/webm",
//     "video/mp3",
//     "video/mp4",
//   ];

//   if (allowedTypes.includes(file.mimetype)) {
//     return cb(null, true);
//   }

//   cb(new Error("Only JPG, PNG and WebP images are allowed"));
// };
// const imageFileFilter = (req, file, cb) => {
//   const allowedTypes = [
//     "image/jpeg",
//     "image/png",
//     "image/webp",
//   ];

//   if (allowedTypes.includes(file.mimetype)) {
//     return cb(null, true);
//   }

//   cb(new Error("Only JPG, PNG and WebP images are allowed"));
// };



// const upload = multer({
//  storage : storage,
//  fileFilter : imageFileFilter,
//  fileFilter : videoFileFilter,
//  limits : {
//   fileSize : 100 * 1024 * 1024 
//  }
// });

// SINGLE IMAGE MULTER PROCESS 
// app.post("/uploads", upload.single("image") , (req,res) => {
//   console.log(req.file)
  

//   res.status(200).json({
//     status : true,
//     message : "File Updated Successfully!",
//     file : req.file
//   })
// })

// MULTIPLE IMAGE MULTER PROCESS 
// app.post("/uploads" , upload.array("images",2) , (req,res) => {
//     console.log(req.file)
    
//     if(!req.files){
//       return res.status(400).json({
//         status : false,
//         message : "Bad Gateway"
//       })
//     }


//     res.status(201).json({
//       status : true,
//       message : "Multiple Images Sent Successfully!",
//       file : req.files
//     })
// })


// app.post("/uploads" , upload.single("video") , (req,res) => {
//     console.log(req.file)
    
//     if(!req.file){
//       return res.status(400).json({
//         status : false,
//         message : "Bad Gateway"
//       })
//     }


//     res.status(201).json({
//       status : true,
//       message : "Multiple Images Sent Successfully!",
//       file : req.file
//     })
// })


// app.listen(PORT , () => {
//   console.log(`Server is listening on Port ${PORT}`);
  
// })


import express from 'express'
import multer from 'multer';



const app = express();
const PORT = 3000


const imageFileFilter = (req,file,cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ]

  if(allowedTypes.includes(file.mimetype)){
   return  cb(null,true)
  }

  cb(new Error("Only JPG, PNG and WebP images are allowed"))
}



const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
 storage : storage,
 fileFilter : imageFileFilter
})

app.post("/uploads" , upload.single("image") , (req,res) => {
  console.log(req.file)

  res.status(201).json({
    status : true,
    message : "File Updated Successfully!",
    file : req.file
  })
  
})

app.post("/uploads-multi", upload.array("images",2) , (req,res) => {
  console.log(req.files);

  if(!req.files || req.files.length < 1){
    return res.status(400).json({
      status : false,
      message : "Invalid Please Check !"
    })
  }

  res.status(201).json({
  status : true,
  message : 'Multiple Images Upload Successfully!',
  file : req.files
  })
  
})

app.listen(PORT , () => {
console.log(`Server is listening on Port ${PORT}`);

})
