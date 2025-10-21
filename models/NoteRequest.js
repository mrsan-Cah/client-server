import mongoose from "mongoose";

const noteRequestSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  rollNo: { type: String, required: true },
  department: { type: String, required: true },
  year: { type: String, required: true },
  semester: { type: String, required: true },
  topic: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const NoteRequest = mongoose.model("NoteRequest", noteRequestSchema);
export default NoteRequest;  // ✅ this line is critical
