# React + Keycloak SSO Demo

Mini project demonstrating authentication with Keycloak using React.

## Features

- Login with Keycloak
- Logout
- Role-based UI
- Admin and User dashboard
- React Router navigation

## Tech Stack

- React
- Keycloak
- OpenID Connect

## Setup

Run Keycloak:

docker run -p 9090:8080 \
-e KEYCLOAK_ADMIN=admin \
-e KEYCLOAK_ADMIN_PASSWORD=admin \
quay.io/keycloak/keycloak start-dev

Start React:

npm install
npm start