import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  department: { type: String, required: true },
    semester: { type: String, required: true },
year: { type: String, required: true },
  fileUrl: { type: String, required: true },
  cloudinary_id: String,
  uploadedBy: String,
  uploadedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Note", noteSchema);
