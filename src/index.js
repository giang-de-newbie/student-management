require("dotenv").config();
const express = require("express");
const cors = require("cors"); // ✅ Thêm dòng này
const studentRoutes = require("./routes/studentRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// ✅ Cấu hình CORS cho phép frontend React (port 3001) gọi API
app.use(
  cors({
    origin: "http://localhost:3001", // hoặc "*" nếu bạn muốn cho phép tất cả
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

// Middleware để đọc JSON body
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);

// Error middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
