import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./app";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/6-StockDivine">
      <App />
    </BrowserRouter>
  </StrictMode>
);