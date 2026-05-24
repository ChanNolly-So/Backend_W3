// server.js
import express from 'express';
import courses from "./course.js";
const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;
    // Implementing the filter logic
    // Hint: Use the filter method to filter the courses array based on the provided criteria
    if (minCredits && maxCredits && parseInt(minCredits) > parseInt(maxCredits)) {
    return res.status(400).json({ error: "Minimum credits cannot be greater than maximum credits" });
}
let results = courses.filter(
     course => course.department.toUpperCase() === dept.toUpperCase()
);

if (level) {
  results = results.filter(
     course => course.level === level
 ); }

 if (minCredits) {
  results = results.filter(
    course => course.credits >= parseInt(minCredits)
     );
        }

if (maxCredits) {
     results = results.filter(
      course => course.credits <= parseInt(maxCredits)
   );
    }

 if (semester) {
  results = results.filter(
   course => course.semester === semester
    );
        }

if (instructor) {
    results = results.filter(
    course =>
    course.instructor.toLowerCase().includes(instructor.toLowerCase())
            );
        }


if (results.length === 0) {
    return res.status(404).json({ error: "No courses found matching" });
}
res.json({results, meta: { total: results.length } });
});



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
