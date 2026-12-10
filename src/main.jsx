import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { DiaryProvider } from "./context/DiaryContext";
import { SettingsProvider } from "./context/SettingsContext";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";
import ErrorBoundary from "./components/ErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")).render(

  <React.StrictMode>
    <ThemeProvider>
      <SettingsProvider>
        <DiaryProvider>
          <BrowserRouter>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </BrowserRouter>
        </DiaryProvider>
      </SettingsProvider>
    </ThemeProvider>
  </React.StrictMode>

);