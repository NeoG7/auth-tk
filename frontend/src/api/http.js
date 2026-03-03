import axios from "axios"; // axios HTTP клиент импорт

export const http = axios.create({ // үндсэн URL тохиргоо
  baseURL: "http://localhost:4000",
});


// request бүрд token автоматаар нэмнэ
http.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});