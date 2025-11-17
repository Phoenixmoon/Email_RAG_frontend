// App.jsx
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { sendDataToBackend } from "./api";

function App() {
  const auth = useAuth();

  // Catch Google OAuth redirect code
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    console.log(code);

    if (code && auth.isAuthenticated && auth.user?.id_token) {
      // Send to backend (Lambda) to exchange for tokens
      fetch("https://1y87s50mx4.execute-api.us-east-1.amazonaws.com/dev/", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth.user.id_token}`
        },
        body: JSON.stringify({ code }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Google tokens:", data);
          // Clean up the URL by removing the code parameter
          window.history.replaceState({}, document.title, window.location.pathname);
        })
        .catch((err) => console.error("Error exchanging code:", err));
    }
  }, [auth.isAuthenticated, auth.user?.id_token]);

  const handleSubmit = async () => {
    const data = { message: "Hello from React!" };
    const result = await sendDataToBackend(data, auth.user.id_token);
    console.log(result);
  };

  const signOutRedirect = () => {
    const clientId = "4mvhs6fghkon9s0g925teleuj";
    const logoutUri = "<logout uri>";
    const cognitoDomain =
      "https://us-east-1eoypeylne.auth.us-east-1.amazoncognito.com";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(
      logoutUri
    )}`;
  };

  const redirectToGoogle = () => {
    const clientId =
      "903566499077-ag1gifbosojt4l4aaqtbha1kc4e6hn9k.apps.googleusercontent.com";
    const redirectUri = "http://localhost:5173/";
    const scope = "https://www.googleapis.com/auth/gmail.readonly";

    const oauthUrl =
      `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${clientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent(scope)}&` +
      `access_type=offline&` +
      `prompt=consent`;

    window.location.href = oauthUrl;
  };

  if (auth.isLoading) return <div>Loading...</div>;
  if (auth.error) return <div>Error: {auth.error.message}</div>;

  if (auth.isAuthenticated) {
    return (
      <div>
        <h2>Hello: {auth.user?.profile.email}</h2>
        <pre>ID Token: {auth.user?.id_token}</pre>
        <pre>Access Token: {auth.user?.access_token}</pre>
        <pre>Refresh Token: {auth.user?.refresh_token}</pre>

        <button onClick={handleSubmit}>Send Data</button>
        <button onClick={redirectToGoogle}>Grant Gmail Access</button>
        <button onClick={() => auth.removeUser()}>Sign out</button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => auth.signinRedirect()}>Sign in</button>
      <button onClick={signOutRedirect}>Sign out</button>
    </div>
  );
}

export default App;
