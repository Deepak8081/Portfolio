import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export function render(isNotFound = false) {
  return renderToString(
    <React.StrictMode>
      <App isNotFound={isNotFound} />
    </React.StrictMode>,
  );
}
