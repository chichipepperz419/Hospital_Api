import mongoose from "mongoose";

interface doctor {

    specialization: string,
    department: string,
    licenseNumber: string,
    yearsOfExperience: string,
    consultationFee: number,
    availability: boolean,
    user: mongoose.Types.ObjectId
}
interface idoctor extends doctor, mongoose.Document {}

const doctorSchema = new mongoose. Schema<idoctor> (
    {
        specialization: {
            type: String,
            required: true,
        },
        department: {
            type: String,
            required: true,
        },
        licenseNumber: {
            type: String,
            required: true,
        },
        yearsOfExperience: {
            type: String,
            required: true,
        },
        consultationFee: {
            type: Number,
            required: true,
        },
        availability: {
            type: Boolean,
            required: true
        },
       user: {
             type: mongoose.Types.ObjectId,
            ref: "user",
            required: true,
},


    },
    { timestamps: true },
);

export const doctorModel = mongoose.model<doctor>("doctor", doctorSchema);

export default doctorModel;