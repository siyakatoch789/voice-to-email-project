// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { Theme } from "@radix-ui/themes";
// import App from "./App.jsx";
// import "@radix-ui/themes/styles.css";
// import { BrowserRouter } from "react-router-dom";
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Theme>
//         <App />
//       </Theme>
//     </BrowserRouter>
//   </StrictMode>
// );
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
