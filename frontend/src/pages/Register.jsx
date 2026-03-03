import { useState } from "react"; // React-н useState hook-ыг импорт хийж байна
import { http } from "../api/http"; // манай http тохиргоотой axios эсвэл fetch хэрэгслийг импорт хийж байна
import { useNavigate } from "react-router-dom"; // хуудас шилжүүлэхэд ашигладаг хөтөч функцыг импорт

export default function Register() { // Register компонентийн эхлэл
  const nav = useNavigate(); // хуудсаар чиглэл өөрчлөх зориулалттай навигатор
  const [email, setEmail] = useState(""); // email хадгалах state
  const [password, setPassword] = useState(""); // password хадгалах state
  const [error, setError] = useState(""); // алдаа мессеж хадгалах state
  const [loading, setLoading] = useState(false); // ачаалж байгааг илтгэх flag

  const submit = async (e) => { // форм илгээх event handler
    e.preventDefault(); // браузерын стандарт илгээх үйлдлийг зогсооно
    setError(""); // өмнөх алдааг цэвэрлэнэ

    if (!email || !password) { // талбар хоосон эсэх шалгалт
      setError("Email болон password оруулна уу"); // алдаа мессеж тогтооно
      return; // дахин илгээхгүйгээр гарна
    }

    setLoading(true); // ачааллын төлөвт шилжих
    try {
      await http.post("/api/auth/register", { email, password }); // backend рүү иргэний өгөгдлийг илгээх

      // ✅ Backend password буцаахгүй — frontend-д хэрэггүй
      nav("/login"); // амжилттай бүртгэсний дараа Login хуудас руу шилжих
    } catch (err) {
      const status = err?.response?.status; // серверийн хариу статусыг авах

      if (status === 409) { // email давхардах тохиолдол
        setError("Энэ email аль хэдийн бүртгэлтэй байна");
      } else if (status === 400) { // шаардлагатай талбар дутуу
        setError("Email болон password заавал");
      } else {
        setError("Register амжилтгүй"); // бусад алдаа
      }
    } finally {
      setLoading(false); // ачаалал дууссан
    }
  };

  return (
    <div> {/* үндсэн контейнер */}
      <h2>Register</h2> {/* бүртгүүлэх хуудасны толгой */}

      <form onSubmit={submit} style={{ display: "grid", gap: 10, maxWidth: 420 }}> {/* торлог буюу grid загвар */}
        <input
          placeholder="email" // имэйл оруулах талбар
          value={email} // хэвийн утга заавар
          onChange={(e) => setEmail(e.target.value)} // email state шинэчлэх
        />

        <input
          placeholder="password" // нууц үг оруулах
          type="password" // бичигдэж байх үед нууцлагдах
          value={password} // state-тай холбох
          onChange={(e) => setPassword(e.target.value)} // state шинэчилнэ
        />

        <button disabled={loading}> {/* ачаалж байвал хаагдана */}
          {loading ? "Creating..." : "Create account"} {/* нөхцөлт илэрхийлэл текст */}
        </button>

        {error && <div style={{ color: "red" }}>{error}</div>} {/* алдаа байвал улаан өнгөөр харуулах */}
      </form>
    </div>
  );
}