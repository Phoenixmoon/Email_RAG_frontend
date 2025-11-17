import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "react-oidc-context";

const cognitoAuthConfig = {
  authority: "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_eOYpeYLNe",
  client_id: "4mvhs6fghkon9s0g925teleuj",
  redirect_uri: "http://localhost:5173/",
  response_type: "code",
  scope: "email openid phone",
  automaticSilentRenew: true,
  silent_redirect_uri: "http://localhost:5173/silent-renew.html",
};

const root = ReactDOM.createRoot(document.getElementById("root"));

// wrap the application with AuthProvider
root.render(
  <React.StrictMode>
    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

