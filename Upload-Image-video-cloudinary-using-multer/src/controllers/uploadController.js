import cloudinary from '../config/config.js'
import Product from '../models/ProductModel.js';



const singleFileUploadController = async (req,res) => {
    try {
     const file = req.file
     const {title,description} = req.body;
    
     if(!file){
        return res.status(201).json({
            status : false,
            message : "Jani file dedo!..."
        })
     }
     console.log("file ---->" , file);
     
    const cloudResponse = await cloudinary.uploader.upload(
        file.path,
        {
            folder : "Multer"
        }
    )
    console.log("res--->",cloudResponse);

    const Productlive = await Product.create({
        title :title,
        description : description,
        image : cloudResponse.secure_url
    })
     
    
     await Productlive.save()
  

      return  res.status(201).json({
            status : true,
            message : "File Uploaded Successfully!"
        })


    } catch (error) {
        console.log(error.message);
        
    }
}
const multiFileUploadController = async (req,res) => {
    try {
        const {title,description} = req.body;
        const files = req.files;

    if(!files){
        return res.status(400).json({
            status : "false",
            message : "Bhai Files To do!....."
        })
    }

    const cloudResponse = await Promise.all(
       files.map((file) => {
        return cloudinary.uploader.upload(
            file.path,
            {
                folder : "MulterPro"
            }
        )
       })
    )

    console.log(cloudResponse)
    const imagesUrl = cloudResponse.map((response) => response.secure_url)
    console.log(imagesUrl);
    

    const Productlive2 = new Product({
        title,
        description,
        images : imagesUrl
    })

     await Productlive2.save()

    res.status(201).json({
        status : true,
        message : "Files Uploaded Successfully!",
        prod : Productlive2
    })




    } catch (error) {
        console.log(error.message);
        
    }
}


export {singleFileUploadController,multiFileUploadController}