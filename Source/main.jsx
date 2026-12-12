import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import Header from "./Header.jsx";
import Home from "./App.jsx";
import Projects from "./Projects.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <HashRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </HashRouter>
    </StrictMode>,
);
