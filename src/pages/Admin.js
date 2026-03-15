function Admin({ keycloak }) {

  return (
    <div>
      <h1>Admin Panel</h1>

      <p>Welcome admin: {keycloak.tokenParsed.preferred_username}</p>

      <button onClick={() => keycloak.logout()}>
        Logout
      </button>
    </div>
  );
}

export default Admin;