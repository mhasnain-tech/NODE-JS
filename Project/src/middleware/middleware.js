
const errorMiddleWare = (err,req,res,next) => {

    console.log(err);

    const statusCode = err.statusCode || 500;
    const message = err || err.message || "Bad Request";
    return res.status(statusCode).json({
        status : "false",
        message : message
    })
    
}

export {errorMiddleWare}