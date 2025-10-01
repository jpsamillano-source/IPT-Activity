const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

// ✅ Allow cross-origin requests (essential for development with a separate frontend like React)
app.use(cors());

// Mock data (in-memory data store)
const students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
    { id: 2, name: "Maria Clara", course: "BSCpE" },
    { id: 3, name: "Liza Soberano", course: "BSCS" },
    { id: 4, name: "Jose Rizal", course: "BSIT" },
    { id: 5, name: "Andres Bonifacio", course: "BSEE" }
];

// 1. ✅ GET all students
// Route: GET /students
app.get("/students", (req, res) => {
    res.json(students);
});

// 2. ✅ GET students by course filter
// Route: GET /students/filter?course={courseName}
// IMPORTANT: This specific route MUST come before the general /students/:id route, 
// otherwise 'filter' might be mistaken for an ID.
app.get("/students/filter", (req, res) => {
    // Extract the 'course' query parameter
    const { course } = req.query; 

    if (course) {
        // Filter students where the course name matches the query (case-insensitive)
        const filtered = students.filter(s => 
            s.course.toLowerCase() === course.toLowerCase()
        );
        return res.json(filtered);
    }
    
    // If no course query is provided, return all students
    res.json(students);
});

// 3. ✅ GET student by ID
// Route: GET /students/:id
app.get("/students/:id", (req, res) => {
    // Parse the ID from the URL parameter
    const studentId = parseInt(req.params.id); 
    
    // Find the student in the mock array
    const student = students.find(s => s.id === studentId);

    if (student) {
        res.json(student);
    } else {
        // Send a 404 Not Found response if the student doesn't exist
        res.status(404).json({ error: "Student not found" });
    }
});


// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
