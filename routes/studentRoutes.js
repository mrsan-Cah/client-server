import express from "express";
import { getStudentNotes, requestNote } from "../controllers/studentController.js";

const router = express.Router();

// Get notes by year & semester
router.get("/notes", getStudentNotes);

// Request new note
router.post("/request", requestNote);

export default router;
