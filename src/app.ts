import express from "express";
import { userRouter } from "./routes/userRoute.js";
import { doctorRouter } from "./routes/doctorRoutes.js";    

const app = express()

app.use(express.json())
app.use("/users", userRouter);
app.use("/doctors", doctorRouter);

app.get("/", (req , res)=>{
    res.send("API IS READY!!!")
})

export default app

