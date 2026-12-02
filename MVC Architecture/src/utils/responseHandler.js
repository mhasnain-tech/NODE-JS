// const successRes = (res,statusCode,status,message,data=[]) => {
// return res.status(statusCode).json({
//     status : status,
//     message : message,
//     data : data
// })
// }
// const errRes = (res,statusCode,status,message,data=[]) => {
// return res.status(statusCode).json({
//     status : status,
//     message : message
// })
// }

// export {successRes,errRes}




const successRes = (res,statusCode,status,msg , data=[]) => {
    return res.status(statusCode).json({
        status : status,
        msg : msg,
        data : data
    })
}
const errRes = (res,statusCode,status,msg) => {
    return res.status(statusCode).json({
        status : status,
        msg : msg,
    })
}

export {successRes,errRes}