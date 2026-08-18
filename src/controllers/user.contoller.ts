import mongoose from "mongoose";
import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import userModel from "../model/userModel.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { sendWelcomeEmail } from "../Services/EmailServices.js";
import { generateToken } from "../utils/token.js";

const verificationToken = crypto.randomBytes(32).toString("hex");
const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, password, role } = req.body;
    const findexistingUser = await userModel.findOne({ email });
    if (findexistingUser) {
      throw new AppError("user with this email already exixts", 400);
    }

    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const genSalt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, genSalt);
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
      role,
      verificationToken,
      verificationTokenExpiry,
    });

await sendWelcomeEmail(email, name , `${process.env.BASE_URL}/verify-email?token=${verificationToken}`).then(()=>{
      console.log("Email sent successfully");
    }).catch((error)=>{
      console.log("Error sending email", error);
    });

    return res.status(201).json({
      message: "user registered successfully",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};


export const forgetPassword = async (
  req: Request,
  res: Response,    
  next: NextFunction
) => {
    try {
        const { email } = req.body;
        const user = await userModel.findOne({ email });
        if(!user){
            throw new AppError("user not found", 404) 
        }
        const resetToken = crypto.randomBytes(32).toString("hex");

        const hashedResetToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

        user.resetPasswordToken = hashedResetToken;
        user. resetPasswordTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // Token expires in 1 hour

        await user.save();

        const resetLink = `${process.env.BASE_URL}/reset-password?token=${resetToken}`;

    }catch (error){
        next (error)
    }
}

export const loginUser = async (
    req: Request,
    res: Response,
    next: NextFunction
)=> {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user){
            throw new AppError("user not found", 404);
        }
        const isPasswordValid =  await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            throw new AppError("invalid password", 401);
        }
        //generate token annd send response
        const Token = generateToken(user._id, user.role);
        return res.status(200).json({
            message: "user logged in successfully",
            token: Token
        })


    }catch (error){
        next (error)
    }
}

