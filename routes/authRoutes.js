import express from "express";
import {
  adminRegister,
  adminLogin,
  studentLogin,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/admin-register", adminRegister);
router.post("/admin-login", adminLogin);
router.post("/student-login", studentLogin);

export default router;
