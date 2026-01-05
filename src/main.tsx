import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { MeetingProvider } from "./context/MeetingContext";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MeetingProvider>
      <App />
    </MeetingProvider>
  </StrictMode>
);
