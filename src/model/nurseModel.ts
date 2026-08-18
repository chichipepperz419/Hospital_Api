import mongoose from "mongoose"

interface nurse {
    shift: string,
    department: string,
    liscenseNumber: string,
    user: mongoose.Types.ObjectId
}

interface inurse extends nurse, mongoose.Document {}

const nurseSchema = new mongoose.Schema<inurse> ( 
    {
        shift:{
            type: String,
            required: true,

        },
        department:{
            type: String,
            required: true,
        },
        liscenseNumber: {
            type: String,
            required: true,
        },
         user: {
        type: mongoose.Types.ObjectId,
        ref: "user",
        required: true,
    },
    }
)
  export const nurseModel = mongoose.model<nurse>("nurse", nurseSchema)

  export default nurseModel