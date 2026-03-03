import React from "react"; // React импорт
import ReactDOM from "react-dom/client"; // DOM руу рэндэр хийх модуль
import { BrowserRouter } from "react-router-dom"; // rutas-ийг BrowserHistory ашиглан санал болгох
import App from "./App.jsx"; // үндсэн апп компонент

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);