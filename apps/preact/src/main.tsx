import { render } from "preact";
import App from "./App";
import "./app.css";

const target = document.getElementById("app");
if (!target) throw new Error("#app not found");

render(<App />, target);
