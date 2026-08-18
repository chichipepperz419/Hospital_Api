import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import AppError from "../utils/AppError.js";
import userModel from "../model/userModel.js";
import bcrypt from "bcrypt";
import nurseModel from "../model/nurseModel.js"


export const RegisterNurse =  async(
    req: Request, 
    res: Response,
    next: NextFunction

)=>{
    try{
        const { shift, department, liscenseNumber } = req.body
        const getUser = await userModel.findById ( req.params.id )
        if (!getUser){
            throw new AppError("user not found", 400)
        }
        const existingNurse = await nurseModel.findOne({ user: getUser._id })
        if (existingNurse){
            throw new AppError ("Nurse with user id already exist", 400)
        }
        const newNurse = await nurseModel.create({
            shift,
            department,
            liscenseNumber,
            user: getUser._id

     })

     return res.status(201).json({
        message: "nurse successfully registered",
        data: newNurse
     })

    }catch(error){
        next(error)
    }
}


export const getOne = async(
    req: Request,
    res: Response,
    next: NextFunction
)=> {
    try {
        const { id } = req.params
        const getnurse = await nurseModel.findById(id).populate("user", "name email role");
        if(!getnurse){
            throw new AppError ( "nurse not found", 404)
        }
        return res.status(200).json({
            message: "One Nurse successfully retrieved",
            data: getnurse
    })

    }catch(error){
        next(error)

    }
}

export const getAll = async(
    req: Request,
    res: Response,
    next: NextFunction
)=>{
    try {
        const allNurses = await nurseModel.find()
        if(!allNurses) {
            throw new AppError ("users not found", 400)
        }
        return res.status(201).json({
            message: "all nurses successfully retrieved",
            data: allNurses
        })

    }catch(error){
        next(error)

    }
}