// src/app.js
const express = require("express"); // Express framework импорт
const cors = require("cors"); // CORS middleware импорт

const authRoutes = require("./routes/auth.routes"); // auth холбоотой маршрутууд
const auth = require("./middlewares/auth.middleware"); // JWT шалгах middleware
const role = require("./middlewares/role.middleware"); // үүрэг (role) шалгах middleware

const app = express(); // express апп эхлүүлэх

app.use(cors({ origin: "http://localhost:5173" })); // frontend-ийн хостыг зөвшөөрнө
app.use(express.json()); // JSON хүсэлт бие-ийг унших

app.use("/api/auth", authRoutes); // /api/auth доорх маршрутуудад authRoutes нэмнэ

// ✅ JWT protected (any logged-in user)
app.get("/api/profile", auth, (req, res) => { // auth middleware хэрэгжихбайна
  res.json(req.user); // хэрэглэгчийн token-д агуулагдсан info-г буцаана
});

// ✅ RBAC protected (ADMIN only)
app.get("/api/admin/metrics", auth, role("ADMIN"), (req, res) => { // зөвхөн ADMIN үүрэгтэй хэрэглэгч
  res.json({
    ok: true,
    message: "Admin only endpoint",
    user: req.user,
  });
});

module.exports = app; // server.js-д ашиглахын тулд экспорт