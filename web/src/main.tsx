import { createRoot } from "react-dom/client";
import Home from "./app/home";
import Privacy from "./app/privacy";
import Support from "./app/support";
import Terms from "./app/terms";
import { initObserve } from "./observe";
import "./styles.css";

initObserve();

const segment = window.location.pathname.split("/")[1];
const Screen =
  segment === "terms"
    ? Terms
    : segment === "privacy"
      ? Privacy
      : segment === "support"
        ? Support
        : Home;

createRoot(document.getElementById("root")!).render(<Screen />);
