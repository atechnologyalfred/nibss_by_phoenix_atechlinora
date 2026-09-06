import AppError from "../utility/app.error.js"
const errorHandler = (err, req, res, next) => {

    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map(error => ({
            field: error.path,
            message: error.message
        }))
        return res.status(400).json(...errors)
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: err.statusCode,
            message: err.message
        })
    }

    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(409).json({
            field: field,
            message: `${err.keyValue[field]} already exist`
        })
    };

    if (err.name === "CastError") {
        return res.status(400).json({
            field: err.path,
            message: `${err.value} is not valid. Please use ${err.kind}`
        })
    }

    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }

    if (err.name === "TokenExpiredError") {
        return res.status(401).json({
            message: "Token has expired"
        })
    }
    console.error(err.message)
    return res.status(500).json({ message: "Internal Server Error" });


}
export default errorHandler;