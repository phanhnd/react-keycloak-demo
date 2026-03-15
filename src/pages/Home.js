function Home({ keycloak }) {

  const login = () => {
    keycloak.login();
  };

  return (
    <div>
      <h1>Home Page</h1>

      {!keycloak.authenticated && (
        <button onClick={login}>Login</button>
      )}

      {keycloak.authenticated && (
        <p>Welcome {keycloak.tokenParsed.preferred_username}</p>
      )}
    </div>
  );
}

export default Home;