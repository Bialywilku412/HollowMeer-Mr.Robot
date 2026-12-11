import { useState } from "react";
import type { SubmitEvent } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "./AuthContext";
import { errorMessage } from "../api/http";
import { RegisterPage } from "./RegisterPage";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        try {
            await login(username, password);
            navigate("/locations");
        } catch (err) {
            setError(errorMessage(err, "Could not log in."));
        }
    }

  return (
    <div>
      <h1>Log in</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit">Log in</button>
      </form>
      {error && <p>{error}</p>}
    <p>
        No account yet? <Link to="/register">Register</Link>
    </p>
    </div>
  );
}