import jwt from "jsonwebtoken";

export function generateToken(userId: any, role: any) {
  return jwt.sign(
    {
      userId,
      role,
    },
    "i love my parent's",
    {
      expiresIn: "1hr",
    },
  );
}

