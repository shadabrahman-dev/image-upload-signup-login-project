import generateToken from "../config/token.js";
import User from "../models/user.models.js";
import bcrypt from "bcrypt";
import uploadOnCloudniary from "../config/cloudinary.config.js";

export const singUp = async (req,res)=>
{
    try {
        const {firstName,lastName,userName,email,password}=req.body;

        if(!firstName || !lastName || !userName || !email || !password)
        {
            return res.status(400).json({ massage: "clint side error" });
        }

        // console.log(req.file);
        let profileImage ;
        if (req.file) {
          profileImage = await uploadOnCloudniary(req.file.path);
        }
        console.log(profileImage);
        

        const existingUser =await User.findOne({email});
        
        if(existingUser)
        {
            return res.status(400).json({ message: "User already exists" });
        }
    
            const hasedPassword =await bcrypt.hash(password,10);
            const newUser = await User.create({
              firstName,
              lastName,
              userName,
              email,
              profileImage,
              password: hasedPassword
            });
            const id=newUser._id;
            const token = generateToken({id})
            res.cookie("token", token, {
              httpOnly: true,
              secure: process.env.NODE_ENV == "production",
              sameSite: "Lax",
              maxAge: 24 * 60 * 60 * 1000,
            });
            return res.status(201).json({newUser});
        
    } catch (error) {
        console.log(error);
        
        return res.status(500).json({ massage: "internal server error" });
    }
}

export const login = async (req,res)=>
{
   try {
     const { email, password } = req.body;
     if (!email && !password) {
       return res
         .status(404)
         .json({ message: "Please enter email and password" });
     }

     const existingUser =await User.findOne({email})
     if(!existingUser)
     {
        return res.status(404).json({ message: "User does not exist" });
     }
        const matchPassword = await bcrypt.compare(password, existingUser.password);
        if(!matchPassword)
        {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = generateToken(existingUser._id);
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV == "producion",
            sameSite:true,
            maxAge:24*60*60*1000
        })
        res.status(200).json({
            massage:`${existingUser.userName} wellcome`,
            user:{firstName:existingUser.firstName},
            profileImage:existingUser.profileImage})

   } catch (error) {
        console.log(error); 
   }

}

export const logOut = async (req,res)=>
{
    try {
        res.clearCookie("token");
        res.status(200).json({massage:"logout successfully"})
    } catch (error) {
        console.log(error); 
    }
}

export const getUserData = async (req, res) => {
  try {
    let userId = typeof req.userId === "object" ? req.userId.id : req.userId;

    if (!userId) {
      return res.status(400).json({ massage: "user is not found" });
    }
    let user = await User.findById(userId);

    if (!user) {
      return res.status(400).json({ massage: "user is not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    
    console.log("getUserData error:", error);
    return res.status(500).json({ message: "internal error" });
  }
};
