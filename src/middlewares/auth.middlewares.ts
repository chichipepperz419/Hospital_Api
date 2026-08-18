import jwt from "jsonwebtoken";

import AppError from "../utils/AppError.js";

export function authenticate(req: any, res: any, next: any) {
    try{
        const authHeader = req.headers.authorization;

        if(!authHeader) {
            throw new AppError ("no token provided", 401);

    }
    const token = authHeader.split(" ")[1];
    const decodedToken = jwt.verify(token, "i love my parent's");
    req.User = decodedToken;
    next();

}catch(error){
    return res.status(500).json({
        message: "invalid token",
        error,
    });
}
};