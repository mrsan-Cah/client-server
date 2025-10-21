import Admin from "../models/Admin.js";
import Student from "../models/Student.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// ✅ Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secretkey", { expiresIn: "1d" });
};

// ✅ Admin Register
export const adminRegister = async (req, res) => {
  try {
    const { username, password, department } = req.body;
    console.log("📩 Register request:", req.body);

    const existing = await Admin.findOne({ username, department });
    if (existing) {
      console.log("⚠️ Already exists:", existing.username);
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = new Admin({ username, password, department });
    await admin.save();

    console.log("✅ Registered Admin (hashed password):", admin.password);

    res.status(201).json({ message: "Admin registered successfully" });
  } catch (err) {
    console.error("🔥 Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Admin Login
export const adminLogin = async (req, res) => {
  try {
    const { username, password, department } = req.body;
    console.log("🟡 Login request:", req.body);

    const admin = await Admin.findOne({ username, department });
    if (!admin) {
      console.log("❌ No admin found for:", username, department);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("✅ Found admin:", admin.username);
    console.log("🔐 Stored hash:", admin.password);

    const isMatch = await bcrypt.compare(password, admin.password);
    console.log("🧩 Password match result:", isMatch);

    if (!isMatch) {
      console.log("❌ Password mismatch");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("🎉 Login success for admin:", username);

    res.json({
      id: admin._id,
      username: admin.username,
      department: admin.department,
      token: generateToken(admin._id),
    });
  } catch (err) {
    console.error("🔥 Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ STUDENT LOGIN
export const studentLogin = async (req, res) => {
  try {
    const { rollNo, dob } = req.body;
    console.log("🟡 Student login request:", req.body);

    if (!rollNo || !dob)
      return res.status(400).json({ message: "Please enter Roll No and DOB" });

    const student = await Student.findOne({ rollNo });
    if (!student) {
      console.log("❌ No student found with roll no:", rollNo);
      return res.status(401).json({ message: "Invalid roll number" });
    }

    console.log("✅ Found student:", student.name, "| DOB:", student.dob);

    if (student.dob.trim() !== dob.trim()) {
      console.log(`❌ DOB mismatch: stored="${student.dob}", received="${dob}"`);
      return res.status(401).json({ message: "Invalid date of birth" });
    }

    console.log("🎉 Student login successful:", student.name);

    res.json({
      id: student._id,
      name: student.name,
      rollNo: student.rollNo,
      department: student.department,
      year: student.year,
      semester: student.semester,
      token: generateToken(student._id),
    });
  } catch (err) {
    console.error("🔥 Student login error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};
