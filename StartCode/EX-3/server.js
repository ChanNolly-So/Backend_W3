import express from 'express';
import courses from "../EX-2/course.js";
import logger from "./logger.js";
import validateQuery from "./validateQuery.js";
import auth from "./auth.js";
const app = express();
const PORT = 3000;

// Global middleware
app.use(logger);

// Route
app.get(
    '/departments/:dept/courses',
    auth,
    validateQuery,
    (req, res) => {

        const { dept } = req.params;
        const {level,minCredits,maxCredits,semester,instructor} = req.query;

        let results = courses.filter(
            course => course.department.toUpperCase() === dept.toUpperCase()
        );

        if (level) {
            results = results.filter(
                course => course.level === level
            );
        }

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
                    course.instructor
                        .toLowerCase()
                        .includes(instructor.toLowerCase())
            );
        }

        if (results.length === 0) {
            return res.status(404).json({
                error: "No courses found matching"
            });
        }

        res.json({
            results,
            meta: {
                total: results.length
            }
        });
    }
);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});