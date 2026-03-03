const router = require("express").Router(); // шинэ router объект үүсгэх
const { register, login } = require("../controllers/auth.controller"); // controller функцууд импорт

router.post("/register", register); // POST /register зам дээр register функц ажиллана
router.post("/login", login); // POST /login зам дээр login функц ажиллана

module.exports = router;