import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import keycloak from "./keycloak";

keycloak.init({
  onLoad: "check-sso",
  pkceMethod: "S256"
}).then(() => {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<App keycloak={keycloak} />);
});