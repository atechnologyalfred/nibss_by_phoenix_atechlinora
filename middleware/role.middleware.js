import AppError from "../utility/app.error.js"
const role = (...roles) => {
    return (req, res, next) => {
        if ((!roles.includes(req.user.role))){
            throw new AppError("You don't have permission", 403)
        }
        next()
    }
}
export default role;