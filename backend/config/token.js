import jwt from "jsonwebtoken";

const generateToken = (id)=>
{
    const token = jwt.sign({id},process.env.JWT_CODE,{expiresIn:"7d"});
    return token;
}

export default generateToken;