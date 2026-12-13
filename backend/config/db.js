import monoose from "mongoose";

const connectDB = async()=>{
    if(!process.env.MONGO_URI){
        throw new Error("MONGO_URI is missing");
    }

    const conn = await monoose.connect(
        process.env.MONGO_URI
    );

    console.log(
        `MongoDB Connected: ${conn.connection.host}`
    );
}

export default connectDB;
