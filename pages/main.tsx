import { createRoot } from "react-dom/client";
import { Portfolio } from "../app/page";
import "../app/globals.css";
import "../app/anna-intro.css";

createRoot(document.getElementById("root")!).render(
  <Portfolio homePath={import.meta.env.BASE_URL} />,
);
