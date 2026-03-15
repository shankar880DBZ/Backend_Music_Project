const mongoose = require("mongoose");

const ConnectDB = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected Successfully : ${conn.connection.host}`);

    }catch(error){
        console.log("Connection Failed : ", error.message);
        process.exit(1);
    }
}

module.exports = ConnectDB;