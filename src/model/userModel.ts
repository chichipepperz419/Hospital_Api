import mongoose from "mongoose";

interface user {
  name: string;
  email: string;
  password: string;
  role: string;
  enum: any[];
  default: any;
  verificationToken: string;
  verificationTokenExpiry: Date;
  resetPasswordToken: string;
  resetPasswordTokenExpiry: Date;
}
interface iuser extends user, mongoose.Document {}

const userSchema = new mongoose.Schema<iuser>(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
    },
    enum: ["Doctor", "Nurse", "Admin", "Receptionist" ],
    default: {
      type: String,
    },
    
   

  },
  { timestamps: true },
);

const userModel = mongoose.model<user>("user", userSchema);

export default userModel;