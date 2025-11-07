const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const {
  validateCreate,
  validateUpdate,
} = require("../validators/studentValidator");

router.post("/", validateCreate, studentController.createStudent);
router.get("/", studentController.getStudents); // list with pagination/filter
router.get("/:id", studentController.getStudentById);
router.put("/:id", validateUpdate, studentController.updateStudent);
router.delete("/:id", studentController.deleteStudent);

module.exports = router;
