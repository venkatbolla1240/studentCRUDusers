// const mongoose = require("mongoose");
// require("dotenv").config();

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);

//         console.log("MongoDB Connected Successfully");
//     } catch (error) {
//         console.error("MongoDB Connection Failed:", error.message);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;


//===vercel db.js===
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
};

module.exports = connectDB;
