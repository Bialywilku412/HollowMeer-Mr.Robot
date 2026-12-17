import { useState } from "react";
import type { SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { errorMessage } from "../api/http";
import { useAuth } from "./AuthContext";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    try {
      await register(username, password);
      navigate("/login");
    } catch (err) {
      setError(errorMessage(err, "Could not register."));
    }
  }

  return (
    <div className="parchment">
      <h1>Register</h1>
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
        <button type="submit">Register</button>
      </form>
      {error && <p>{error}</p>}
    </div>
  );
}