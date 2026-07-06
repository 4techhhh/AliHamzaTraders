import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

document.body.style.margin = "0";
document.body.style.minWidth = "320px";
document.body.style.overflowX = "hidden";
document.body.style.fontFamily = '"Trebuchet MS", "Segoe UI", sans-serif';
document.body.style.background =
  "radial-gradient(circle at top left, rgba(210, 156, 78, 0.22), transparent 28%), linear-gradient(180deg, #f7f1e7 0%, #fffdf8 55%, #efe4d1 100%)";
document.body.style.color = "#1f2933";

rootElement.style.minHeight = "100vh";

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
