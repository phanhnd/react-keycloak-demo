import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Admin from "./pages/Admin";
import User from "./pages/User";

function App({ keycloak }) {

  return (

    <BrowserRouter>

      <Navbar keycloak={keycloak} />

      <Routes>

        <Route
          path="/"
          element={<Home keycloak={keycloak} />}
        />

        <Route
          path="/admin"
          element={<Admin keycloak={keycloak} />}
        />

        <Route
          path="/user"
          element={<User keycloak={keycloak} />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;