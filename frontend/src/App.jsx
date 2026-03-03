import { Routes, Route, Navigate } from "react-router-dom"; // маршрутуудыг тодорхойлох элементүүд
import Navbar from "./components/Navbar"; // навигацийн бар
import Login from "./pages/Login"; // Login хуудас
import Register from "./pages/Register"; // Register хуудас
import Profile from "./pages/Profile"; // Profile хуудас
import ProtectedRoute from "./components/ProtectedRoute"; // хамгаалалттай маршрут

export default function App() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<div>404</div>} />
      </Routes>
    </div>
  );
}