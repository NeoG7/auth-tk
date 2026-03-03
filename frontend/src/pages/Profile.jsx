import { useEffect, useState } from "react"; // хуульжуулалт хийгдэж байгаа hook
import { http } from "../api/http"; // http-ийн инстанс

export default function Profile() { // Profile компонент
  const [me, setMe] = useState(null); // өөрийн мэдээлэл
  const [err, setErr] = useState(""); // алдаа мессеж

  useEffect(() => { // компонент ачааллах үед гүйцэтгэгдэнэ
    (async () => {
      try {
        const r = await http.get("/api/profile"); // өгөгдөл татах
        setMe(r.data); // state-д байршуулах
      } catch (e) {
        setErr(e?.response?.data?.message || "Failed to load profile"); // алдаа барьж авах
      }
    })();
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      {err && <div style={{ color: "crimson" }}>{err}</div>}
      <pre style={{ background: "#111", color: "#0f0", padding: 12, borderRadius: 8 }}>
        {me ? JSON.stringify(me, null, 2) : "Loading..."}
      </pre>
    </div>
  );
}