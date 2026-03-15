import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://localhost:9090",
    realm: "demo-realm",
    clientId: "demo-react"
});

export default keycloak; 

