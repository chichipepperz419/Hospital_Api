import { Router } from "express";
import { registerUser, forgetPassword, loginUser } from "../controllers/user.contoller.js";

const userRouter = Router();
userRouter.post("/register", registerUser);
userRouter.post("/forgetPassword", forgetPassword);
userRouter.get("/login", loginUser);


export { userRouter }