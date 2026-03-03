import { Link, useNavigate } from "react-router-dom"; // холбоос болон навигацийн хандалт

export default function Navbar() { // Navbar компонент
  const nav = useNavigate(); // чиглэл өөрчлөх функц
  const token = localStorage.getItem("access_token"); // токен байгаа эсэх

  const logout = () => { // гарж байгаа үйлдэл
    localStorage.removeItem("access_token"); // токен устгах
    nav("/login"); // login хуудас руу
  };

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/profile">Profile</Link>

      <div style={{ marginLeft: "auto" }}>
        {token ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <span style={{ opacity: 0.7 }}>Not logged in</span>
        )}
      </div>
    </div>
  );
}