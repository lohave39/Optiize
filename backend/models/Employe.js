import mongoose from "mongoose";


const employeeSchema=new mongoose.Schema({
     
    name: {
      type: String,
      required: true,
      trim: true
    },
    number: {
      type: String,
      required: true
    },
    employeeId: {
      type: String,
      required: true,
      unique: true // to avoid duplicate IDs
    },
    department: {
      type: String,
      required: true,
      index: true // ✅ indexing for frequent queries by department
    }
  },
  { timestamps: true }
)
employeeSchema.index({department:1})
employeeSchema.index({ employeeId: 1 });

export default mongoose.model("Employe",employeeSchema)