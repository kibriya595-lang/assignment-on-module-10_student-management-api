const mongoose = require("mongoose");
require("dotenv").config();

const DB_URI = process.env.DB_URI;

const dbConnect = async () => {
    try {
        const dbConnectd = await mongoose.connect(DB_URI);
        if (dbConnect) {
            console.log("DB Connected..");
        }else{
            console.log("Invalid Connection String.!");
        };
    } catch (error) {
        console.log("Internal Server Error.!", error);
    };
};

module.exports = dbConnect;