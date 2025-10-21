import NoteRequest from "../models/NoteRequest.js";

export const addNoteRequest = async (req, res) => {
  try {
    const newRequest = new NoteRequest(req.body);
    await newRequest.save();
    res.status(201).json({ message: "Note request submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getAllRequests = async (req, res) => {
  try {
    const requests = await NoteRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
