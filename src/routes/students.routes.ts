import express from "express";
import * as studentsController from "../controllers/students.controller";

const router = express.Router();

// 127.0.0.1:5000/students
router.get("/", studentsController.getStudents);

// 127.0.0.1:5000/students/:studentId
// le : indique que studentId est un paramètre de la route
// le studentId doit etre pareil à celui de la route définie dans le controller (req.params.studentId)
router.get("/:studentId", studentsController.getStudentById);

router.post("/", studentsController.createStudent);

router.put("/:id", studentsController.updateStudent);

router.delete("/:id", studentsController.deleteStudent);

export { router };

