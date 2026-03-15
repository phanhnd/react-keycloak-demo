function User({ keycloak }) {

  return (
    <div>
      <h1>User Dashboard</h1>

      <p>Hello {keycloak.tokenParsed.preferred_username}</p>

      <button onClick={() => keycloak.logout()}>
        Logout
      </button>
    </div>
  );
}

export default User;