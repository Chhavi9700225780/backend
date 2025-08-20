const express = require("express");
const app = express();

require("dotenv").config();
const PORT = process.env.Port || 3000;

app.use(express.json());
const fileupload = require("express-fileupload");
app.use(fileupload());


const dbconnect = require("./config/database");
dbconnect();

const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

const Upload = require("./routes/FileUpload");
app.use("api/v1/upload" , Upload);

app.listen(PORT, ()=>{
    console.log(`App is running is at ${PORT}`);
});
