import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { TextField } from "../components/ui/TextField";
import { Button } from "../components/ui/Button";
import { MailIcon, LockIcon, MedicalIcon } from "../components/ui/Icons";
import { ApiError } from "../lib/api";

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await login(username, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError
          ? "Incorrect username or password."
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-5 py-8 bg-background">
      <div className="w-full max-w-md flex flex-col items-center">
        <div className="mb-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 shadow-lg text-on-primary-container">
            <MedicalIcon width={32} height={32} />
          </div>
          <h1 className="text-3xl font-semibold text-primary tracking-tight">
            SeizureLogs
          </h1>
          <p className="text-on-surface-variant mt-2">
            Secure access to your health data
          </p>
        </div>

        <div className="w-full bg-card rounded-xl p-6 md:p-8 shadow-xl border border-card-border">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <TextField
              id="username"
              label="Username"
              icon={<MailIcon width={18} height={18} />}
              placeholder="your_username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              icon={<LockIcon width={18} height={18} />}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            {error && <p className="text-sm text-error">{error}</p>}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in…" : "Log In"}
            </Button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-on-surface-variant">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary font-medium hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
