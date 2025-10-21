import Student from "../models/Student.js";
import Note from "../models/Note.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Add student
export const addStudent = async (req, res) => {
  try {
    const { rollNo, name, dob, year, semester } = req.body;
    const student = await Student.create({
      rollNo,
      name,
      dob,
      department: req.admin.department,
      year,
      semester,
    });
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all students of admin's department
export const getStudents = async (req, res) => {
  const students = await Student.find({ department: req.admin.department });
  res.json(students);
};

// Upload note
export const uploadNote = async (req, res) => {
  try {
    const { title, year, semester } = req.body;
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const result = await cloudinary.v2.uploader.upload(req.file.path, {
      resource_type: "raw",
    });

    fs.unlinkSync(req.file.path);

    const note = await Note.create({
      title,
      department: req.admin.department,
      year,
      semester,
      fileUrl: result.secure_url,
      cloudinary_id: result.public_id,
      uploadedBy: req.admin.username,
    });

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get notes of admin's department
export const getNotes = async (req, res) => {
  const notes = await Note.find({ department: req.admin.department });
  res.json(notes);
};
