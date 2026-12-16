import React from "react";
import App from "./App.jsx";

// Runs once in Node during `npm run build`, never in the browser. scripts/build.mjs builds
// this file as its own throwaway bundle, runs it, and puts the HTML inside #root in
// dist/index.html, so crawlers that don't run JS see the real page instead of an empty div.
// src/index.jsx then hydrates onto that markup. The <title> and meta tags are static in
// index.html, so only the body HTML is returned here.
//
// Nothing in the client code may import this file. react-dom/server is 327KB, bigger than
// the whole app, and an earlier plugin-based setup shipped it to every visitor by accident.
// Keeping the two builds separate is what prevents that.
export async function prerender() {
  const { renderToString } = await import("react-dom/server");
  const html = renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  return { html };
}
