import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { TextField } from "../components/ui/TextField";
import { Button } from "../components/ui/Button";
import {
  UserIcon,
  MailIcon,
  LockIcon,
  MedicalIcon,
} from "../components/ui/Icons";
import { ApiError } from "../lib/api";

export default function RegisterPage() {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    try {
      await register(username, password, email || undefined);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <header className="w-full sticky top-0 bg-surface flex items-center px-5 h-touch">
        <div className="flex items-center gap-2 text-primary">
          <MedicalIcon width={22} height={22} />
          <span className="text-lg font-semibold tracking-tight">
            SeizureLogs
          </span>
        </div>
      </header>

      <div className="grow flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl font-semibold text-on-surface mb-2">
              Create your account
            </h1>
            <p className="text-on-surface-variant flex items-center justify-center md:justify-start gap-1">
              <LockIcon width={16} height={16} />
              Your data is private and only visible to you.
            </p>
          </div>

          <div className="bg-surface-container rounded-xl p-6 md:p-8 shadow-xl border border-card-border">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <TextField
                id="username"
                label="Username"
                icon={<UserIcon width={18} height={18} />}
                placeholder="e.g. jane_doe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
              />
              <TextField
                id="email"
                label="Email (optional)"
                type="email"
                icon={<MailIcon width={18} height={18} />}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <div>
                <TextField
                  id="password"
                  label="Password"
                  type="password"
                  icon={<LockIcon width={18} height={18} />}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />
                <p className="mt-2 text-sm text-on-surface-variant">
                  Must be at least 8 characters.
                </p>
              </div>
              {error && <p className="text-sm text-error">{error}</p>}
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Creating account…" : "Sign Up"}
              </Button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-on-surface-variant">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary font-medium hover:underline"
              >
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
