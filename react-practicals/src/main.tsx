import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// StrictMode renders components twice and runs effects mount→unmount→mount in DEV.
// It exists to surface impure renders and missing effect cleanups (see Lab 04).
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
