import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config()
const checkAuth = (req, res, next) => {
  try {
    let token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ massage: "user is not authenticated" });
    }
    let decoded = jwt.verify(token, process.env.JWT_CODE);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(500).json({ massage: "internal error" });
  }
};
export default checkAuth;