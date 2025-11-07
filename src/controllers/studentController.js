const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

//create
exports.createStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, email, dob, grade } = req.body;
    const newStudent = await prisma.student.create({
      data: { firstName, lastName, email, dob: new Date(dob), grade },
    });
    res.status(201).json(newStudent);
  } catch (error) {
    next(error);
  }
};

//read, search, pagination
exports.getStudents = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { firstName: { contains: search, mode: "insensitive" } },
            { lastName: { contains: search, mode: "insensitive" } },
          ],
        }
      : {};

    const [students, totalStudents] = await Promise.all([
      prisma.student.findMany({
        where,
        skip,
        take: limit,
        orderBy: { id: "asc" },
      }),
      prisma.student.count({ where }),
    ]);

    const totalPages = Math.ceil(totalStudents / limit);

    res.json({
      currentPage: page,
      totalPages,
      totalStudents,
      results: students,
    });
  } catch (error) {
    next(error);
  }
};

//read one by one
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await prisma.student.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    next(error);
  }
};

//update
exports.updateStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, email, dob, grade } = req.body;
    const updatedStudent = await prisma.student.update({
      where: { id: parseInt(req.params.id) },
      data: { firstName, lastName, email, dob: new Date(dob), grade },
    });
    res.json(updatedStudent);
  } catch (error) {
    next(error);
  }
};

//delete
exports.deleteStudent = async (req, res, next) => {
  try {
    await prisma.student.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    next(error);
  }
};
