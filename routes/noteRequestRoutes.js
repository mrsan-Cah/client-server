import express from "express";
import { addNoteRequest, getAllRequests } from "../controllers/noteRequestController.js";

const router = express.Router();

router.post("/", addNoteRequest); // student submits a request
router.get("/", getAllRequests);  // admin views all requests

export default router;
