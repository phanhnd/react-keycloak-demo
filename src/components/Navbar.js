import { Link } from "react-router-dom";

function Navbar({ keycloak }) {

  const isLoggedIn = keycloak.authenticated;

  const username = keycloak.tokenParsed?.preferred_username;

  const roles = keycloak.tokenParsed?.realm_access?.roles || [];

  const isAdmin = roles.includes("admin");

  const login = () => {
    keycloak.login();
  };

  const logout = () => {
    keycloak.logout();
  };

  return (
    <nav style={styles.nav}>

      <div style={styles.left}>
        <Link to="/">Home</Link>

        {isLoggedIn && !isAdmin && (
          <Link to="/user">User Dashboard</Link>
        )}

        {isLoggedIn && isAdmin && (
          <Link to="/admin">Admin Panel</Link>
        )}
      </div>

      <div style={styles.right}>

        {isLoggedIn ? (
          <>
            <span style={styles.user}>
              Hello {username}
            </span>

            <button onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <button onClick={login}>
            Login
          </button>
        )}

      </div>

    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    background: "#abc1ed",
    color: "white"
  },

  left: {
    display: "flex",
    gap: "20px"
  },

  right: {
    display: "flex",
    gap: "10px"
  },

  user: {
    marginRight: "10px"
  }
};

export default Navbar;