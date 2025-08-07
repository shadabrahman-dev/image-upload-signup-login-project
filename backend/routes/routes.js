import express, { Router } from "express";
import { getUserData, login, logOut, singUp } from "../controllers/auth.js";
import { upload } from "../middlewares/multer.js";
import checkAuth from "../middlewares/checkAuth.js"
const routers = express(Router);

routers.post("/singup",upload.single("profileImage"),singUp)
routers.post("/login",login);
routers.post("/logout",logOut);
routers.get("/getuserdata",checkAuth,getUserData)

export default routers;