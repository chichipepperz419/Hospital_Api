import { Router } from "express";
import { getAll, RegisterNurse, getOne } from "../controllers/nurse.Controller.js";

const NurseRouter = Router();

NurseRouter.post("/Register/:id", RegisterNurse)
NurseRouter.get("/get/:id", getOne )
NurseRouter.get("/", getAll)

export  { NurseRouter }


