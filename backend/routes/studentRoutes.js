const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const { authenticate, allowRoles } = require("../middleware/auth");

// Every student API requires login.
router.use(authenticate);

// CREATE - Both Admin and User can add students.
router.post("/", allowRoles("admin", "user"), async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();
        res.status(201).json({ message: "Student Added Successfully", student: savedStudent });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ - Both roles can view students.
router.get("/", allowRoles("admin", "user"), async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", allowRoles("admin", "user"), async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: "Student Not Found" });
        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE and DELETE - Admin only. User API calls are rejected by the backend too.
router.put("/:id", allowRoles("admin"), async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedStudent) return res.status(404).json({ message: "Student Not Found" });
        res.status(200).json({ message: "Student Updated Successfully", student: updatedStudent });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", allowRoles("admin"), async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) return res.status(404).json({ message: "Student Not Found" });
        res.status(200).json({ message: "Student Deleted Successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
