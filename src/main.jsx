// main.jsx - THE STARTING POINT
// It finds the empty <div id="root"> in index.html and tells React to show our <App /> inside it.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";          // loads our CSS (colors, fonts, layout) for the whole site

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
