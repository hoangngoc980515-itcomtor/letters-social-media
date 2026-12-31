import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// Buổi 10: bọc App trong BrowserRouter để dùng được Routes, Route, NavLink, useNavigate...
// basename: trang web chạy ở https://.../letters-social-media/ (GitHub Pages) chứ không phải gốc "/",
// nên lấy đường dẫn gốc từ cấu hình "base" của Vite (import.meta.env.BASE_URL = "/letters-social-media/").
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <App />
        </BrowserRouter>
    </StrictMode>
);
