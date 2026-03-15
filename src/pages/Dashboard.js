import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ keycloak }) {

  const navigate = useNavigate();

  useEffect(() => {

    const roles = keycloak.tokenParsed.realm_access.roles;

    if (roles.includes("admin")) {
      navigate("/admin");
    } else {
      navigate("/user");
    }

  }, []);

  return <div>Loading...</div>;
}

export default Dashboard;