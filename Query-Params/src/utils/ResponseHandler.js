const successRes = (res,statusCode,status,message,data=[]) => {
    return res.status(statusCode).json({
        status : status,
        message : message,
        data : data
    })
}
const errRes = (res,statusCode,status,message) => {
    return res.status(statusCode).json({
        status : status,
        message : message,
    })
}


export {successRes,errRes}