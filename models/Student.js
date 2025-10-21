import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  dob: { type: String, required: true }, // DD-MM-YYYY
  department: { type: String, required: true },
  semester: { type: String, required: true },
year: { type: String, required: true }

});

export default mongoose.model("Student", studentSchema);
