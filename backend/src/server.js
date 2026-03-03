require("dotenv").config(); // .env файлнаас орчны хувьсагч унших
const app = require("./app"); // express апп-г импорт

const PORT = process.env.PORT || 4000; // портын дугаар (default 4000)

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});