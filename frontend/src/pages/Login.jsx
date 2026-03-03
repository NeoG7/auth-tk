import { useState } from "react"; // useState hook авчирна
import { http } from "../api/http"; // http axios инстанс
import { useNavigate } from "react-router-dom"; // хуудсаар шилжих функц

export default function Login() { // Login компонент
  const nav = useNavigate(); // навигацийн обьект
  const [email, setEmail] = useState(""); // имэйл state
  const [password, setPassword] = useState(""); // нууц үг state
  const [loading, setLoading] = useState(false); // ачааллын төлөв
  const [err, setErr] = useState(""); // алдаа мессеж

  const submit = async (e) => { // форм илгээх event
    e.preventDefault(); // стандарт илгээхийг зогсооно
    setErr(""); // өмнөх алдааг арилгана
    setLoading(true); // ачаалал эхэлсэн
    try {
      const r = await http.post("/api/auth/login", { email, password }); // сервер рүү илгээх
      localStorage.setItem("access_token", r.data.token); // токен хадгалах
      nav("/profile"); // profile руу чиглүүлэх
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Login failed"); // алдааны мессеж
    } finally {
      setLoading(false); // ачаалал дууссан
    }
  };

  return (
    <div> {/* контейнер */}
      <h2>Login</h2> {/* толгой */}
      <form onSubmit={submit} style={{ display: "grid", gap: 10, maxWidth: 420 }}> {/* grid загвар */}
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" /> {/* имэйл */}
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          type="password"
        /> {/* нууц үг */}
        <button disabled={loading}>{loading ? "..." : "Login"}</button> {/* товч */}
        {err && <div style={{ color: "crimson" }}>{err}</div>} {/* алдаа */}
      </form>
    </div>
  );
}