import mongoose from "mongoose"

const databaseConnection = async () => {
    try {
        const conn = await mongoose.connect('mongodb://localhost:27017/nibss_by_phoenix');
        console.log(`Database is connected to ${conn.connection.host}:${conn.connection.port}`)
    } catch (err) {
        console.error(err.message)
    }

    }
export default databaseConnection;