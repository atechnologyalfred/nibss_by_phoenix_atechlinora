import mongoose from "mongoose"

const databaseConnection = async () => {
    try {
        const conn = await mongoose.connect(process.env.DB_CONNECTION);
        console.log(`Database is connected to mongodb atlas`)
    } catch (err) {
        console.error(err.message)
    }

    }
export default databaseConnection;