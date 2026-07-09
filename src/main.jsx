import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { ThemeProvider } from "./context/ThemeContext";
import { InterviewProvider } from "./context/InterviewContext";

import "./styles/global.css";
import "./styles/variables.css";
import "./styles/utilities.css";
import "./styles/animations.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <InterviewProvider>
        <App />
      </InterviewProvider>
    </ThemeProvider>
  </React.StrictMode>
);