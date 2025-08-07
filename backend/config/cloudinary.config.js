import dotenv from "dotenv";
dotenv.config()
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudniary = async (filePath)=>
{
    try {
        if(!filePath)
        {
            return null;
        }
        const result = await cloudinary.uploader.upload(filePath)
        // console.log(result);

        fs.unlinkSync(filePath);

        return result.secure_url
    } catch (error) {
        fs.unlinkSync(filePath);
        console.log(error);
        
    }
}

export default uploadOnCloudniary;

