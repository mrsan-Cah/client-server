import express from "express";
import { protectAdmin } from "../middleware/authMiddleware.js";
import {
  addStudent,
  getStudents,
  uploadNote,
  getNotes
} from "../controllers/adminController.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Protect all admin routes
router.use(protectAdmin);

// Students
router.post("/students", addStudent);
router.get("/students", getStudents);

// Notes
router.post("/notes", upload.single("file"), uploadNote);
router.get("/notes", getNotes);

export default router;
