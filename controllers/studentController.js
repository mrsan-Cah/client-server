import Note from "../models/Note.js";

// GET /api/student/notes?department=&year=&semester=
export const getStudentNotes = async (req, res) => {
  const { department, year, semester } = req.query;

  if (!department || !year || !semester) {
    return res.status(400).json({ message: "Department, year, and semester are required" });
  }

  try {
    // Ensure year and semester are numbers
    const notes = await Note.find({
      department,
      year: Number(year),
      semester: Number(semester)
    });

    res.json(notes); // Return the array of notes
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch notes" });
  }
};

// POST /api/student/request
export const requestNote = async (req, res) => {
  // You can implement logic to store a new note request
  res.json({ message: "Note request received" });
};
