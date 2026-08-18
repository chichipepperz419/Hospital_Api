import mongoose from "mongoose"
import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js"; 
import doctorModel from "../model/doctorModel.js"; 
import userModel from "../model/userModel.js";
import crypto from "crypto";


 
export const registerDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { specialization, department, licenseNumber, yearsOfExperience, consultationFee, availability } = req.body;
        const getUserid = await userModel.findById(req.params.id);
        if (!getUserid){
            throw new AppError ("user not found", 404 )
        }
            const existingDoctor = await doctorModel.findOne({ user: getUserid._id });
        if(existingDoctor){
            throw new AppError("Doctor with this user ID already exists", 400);
        }

        
        const newDoctor = await doctorModel.create({
            specialization,
            department,
            licenseNumber,
            yearsOfExperience,
            consultationFee,
            availability,
            user: getUserid._id
        });
    

        return res.status(201).json({ 
            message: "Doctor registered successfully",
            data: newDoctor
        })

    }catch (error){ 
        next (error)
    }
}

export const getAllDoctors = async (
    req: Request, 
    res: Response,
    next: NextFunction
)=> {
    try { 
        //const { userId } =
        const doctors = await doctorModel.find().populate("user", "name email role");
        return res.status(200).json({
            message: "Doctors retrieved successfully",
            data: doctors
        })
    }catch (error){
        next(error)
    }
}

export const getOneDoctor = async (
    req: Request,
    res: Response,  
    next: NextFunction
) => {
    try { 
        const doctorId =  req.params.id;
        const doctor = await doctorModel.findById(doctorId).populate("user", "name email role");
        if (!doctor) {
            throw new AppError("Doctor not found", 404);
        }
        return res.status(200).json({
            message: "Doctor retrieved successfully",
            data: doctor
        });
    } catch (error) {
        next(error);
    }
}