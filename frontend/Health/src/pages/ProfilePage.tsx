import { useEffect, useState, type FormEvent } from "react";
import { AppShell } from "../components/layout/AppShell";
import { TopAppBar } from "../components/layout/TopAppBar";
import { TextField } from "../components/ui/TextField";
import { Button } from "../components/ui/Button";
import { LockIcon, UserIcon } from "../components/ui/Icons";
import { deleteAccount, getProfile, updateProfile } from "../lib/api";
import { useAuth } from "../lib/AuthContext";
import type { Profile } from "../types";

export default function ProfilePage() {
  const { logout } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [diagnoses, setDiagnoses] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const p = await getProfile();
        if (cancelled) return;
        setProfile(p);
        setDiagnoses(p.diagnoses ?? "");
        setContactName(p.emergency_contact_name ?? "");
        setContactNumber(p.emergency_contact_number ?? "");
      } catch {
        if (!cancelled) setError("Couldn't load your profile.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    setSaved(false);
    try {
      const updated = await updateProfile({
        diagnoses,
        emergency_contact_name: contactName,
        emergency_contact_number: contactNumber,
      });
      setProfile(updated);
      setSaved(true);
    } catch {
      setError("Couldn't save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteAccount(e: FormEvent) {
    e.preventDefault();
    setDeleteError(null);
    setDeleting(true);
    try {
      await deleteAccount(deletePassword);
      logout();
    } catch (err: any) {
      const message =
        err?.data?.password ||
        "Couldn't delete your account. Please try again.";
      setDeleteError(message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AppShell>
      <TopAppBar title="Safety & Profile" leading="avatar" />

      <main className="px-5 py-6 pb-32 max-w-2xl mx-auto w-full flex flex-col gap-6">
        {isLoading && (
          <p className="text-on-surface-variant text-sm">Loading…</p>
        )}

        {!isLoading && profile && (
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
              <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                <LockIcon width={14} height={14} />
                Only visible to you
              </div>
              <TextField
                id="diagnoses"
                label="Diagnosis (optional)"
                placeholder="e.g. Focal epilepsy"
                value={diagnoses}
                onChange={(e) => setDiagnoses(e.target.value)}
              />
            </section>

            <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
              <h2 className="text-xl font-semibold text-on-surface flex items-center gap-2">
                <UserIcon className="text-primary" width={20} height={20} />
                Emergency Contact
              </h2>
              <TextField
                id="contact-name"
                label="Name"
                placeholder="e.g. Jane Doe"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />
              <TextField
                id="contact-number"
                label="Phone number"
                type="tel"
                placeholder="e.g. +1 555 123 4567"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
              />
            </section>

            {error && <p className="text-error text-sm">{error}</p>}
            {saved && (
              <p className="text-primary text-sm">Changes saved.</p>
            )}

            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save Changes"}
            </Button>
          </form>
        )}

        <Button variant="secondary" onClick={logout} type="button">
          Log Out
        </Button>

        <section className="bg-card rounded-xl p-6 border border-error/40 flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold text-error mb-1">
              Danger Zone
            </h2>
            <p className="text-on-surface-variant text-sm">
              Permanently deletes your account and every seizure and
              context log you've recorded. This cannot be undone.
            </p>
          </div>

          {!confirmingDelete ? (
            <Button
              variant="danger"
              type="button"
              onClick={() => setConfirmingDelete(true)}
            >
              Delete Account
            </Button>
          ) : (
            <form
              className="flex flex-col gap-3"
              onSubmit={handleDeleteAccount}
            >
              <TextField
                id="delete-password"
                label="Enter your password to confirm"
                type="password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                autoFocus
              />
              {deleteError && (
                <p className="text-error text-sm">{deleteError}</p>
              )}
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => {
                    setConfirmingDelete(false);
                    setDeletePassword("");
                    setDeleteError(null);
                  }}
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  type="submit"
                  disabled={deleting || !deletePassword}
                >
                  {deleting ? "Deleting…" : "Permanently Delete"}
                </Button>
              </div>
            </form>
          )}
        </section>
      </main>
    </AppShell>
  );
}