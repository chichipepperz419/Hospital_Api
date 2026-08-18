import {Router } from "express";
import { registerDoctor, getAllDoctors, getOneDoctor } from "../controllers/doctor.controllers.js";

const doctorRouter = Router();

doctorRouter.post("/register/:id", registerDoctor);
doctorRouter.get("/all", getAllDoctors);
doctorRouter.get("/:id", getOneDoctor);


export { doctorRouter }
