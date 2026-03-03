const bcrypt = require("bcrypt"); // нууц үгийг hash-ээр хамгаалах сан
const jwt = require("jsonwebtoken"); // JSON Web Token үүсгэх сан
const prisma = require("../config/prisma"); // Prisma-ийн үүсгэсэн өгөгдлийн сангийн клиент

exports.register = async (req, res) => { // шинэ хэрэглэгч регистр хийх функц
  const { email, password } = req.body; // хүсэлтийн биеэс имэйл, нууц үгийг салгах

  const hash = await bcrypt.hash(password, 10); // нууц үгийг 10 rounds-ээр hash хийх

  const user = await prisma.user.create({ // SQL-д шинэ мөр үүсгэх
    data: { email, password: hash }, // имэйл ба hash-ыг оруулах
  });

  res.json(user); // хэрэглэгчийн мэдээллийг JSON-р буцаах
};

exports.login = async (req, res) => { // хэрэглэгч нэвтрэх үйлдэл
  const { email, password } = req.body; // хүсэлтийн биеэс өгөгдлийг салгана

  const user = await prisma.user.findUnique({ where: { email } }); // имэйлээр хэрэглэгч хайна
  if (!user) return res.status(401).json({ message: "User not found" }); // олдохгүй бол 401 буцаана

  const ok = await bcrypt.compare(password, user.password); // өгөгдсөн нууц үгийг датабаазын hash-тэй харьцуулах
  if (!ok) return res.status(401).json({ message: "Wrong password" }); // буруу бол 401

  const token = jwt.sign( // JWT токен үүсгэнэ
    { userId: user.id, role: user.role }, // payload-д id ба үүрэг (role)
    process.env.JWT_SECRET, // .env-ээс JWT нууц түлхүүр
    { expiresIn: "1h" } // хугацаа 1 цаг
  );

  res.json({ token }); // токен-ыг JSON хэлбэрээр илгээнэ
};