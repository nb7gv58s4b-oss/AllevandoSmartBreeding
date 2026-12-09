
import { useState } from "react";
import { Lock, LogIn, Mail, ShieldCheck } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import {
  AuthError,
  AuthLink,
  GoogleButton,
  OrDivider,
  SubmitButton,
} from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { safeReturnTo } from "@/lib/authReturnTo";

export function LoginPage() {
  const returnTo = safeReturnTo();

  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [factorId, setFactorId] = useState(null);
  const [challengeId, setChallengeId] = useState(null);
  const [destination, setDestination] = useState(returnTo);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const submittedEmail = String(
      new FormData(form).get("email") ?? ""
    ).trim();

    setError("");
    setBusy(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: submittedEmail,
          password,
        });

      if (loginError) throw loginError;

      const isAdmin = data.user?.app_metadata?.role === "admin";

      const nextDestination =
        isAdmin && returnTo === "/" ? "/admin" : returnTo;

      setDestination(nextDestination);

      const { data: factorsData, error: factorsError } =
        await supabase.auth.mfa.listFactors();

      if (factorsError) throw factorsError;

      const verifiedFactors =
        factorsData?.totp?.filter(
          (factor) => factor.status === "verified",
        ) ?? [];

      if (verifiedFactors.length > 0) {
        const factor = verifiedFactors[0];

        const { data: challengeData, error: challengeError } =
          await supabase.auth.mfa.challenge({
            factorId: factor.id,
          });

        if (challengeError) throw challengeError;

        setFactorId(factor.id);
        setChallengeId(challengeData.id);
        setBusy(false);
        return;
      }

      if (isAdmin) {
        window.location.assign(
          `/mfa?setup=1&returnTo=${encodeURIComponent(nextDestination)}`,
        );
        return;
      }

      window.location.assign(nextDestination);
    } catch (err) {
      setError(err.message || "Email o password non corrette");
      setBusy(false);
    }
  }

  async function verifyCode(e) {
    e.preventDefault();

    if (!factorId || !challengeId || code.length !== 6) return;

    setError("");
    setBusy(true);

    try {
      const { error: verifyError } =
        await supabase.auth.mfa.verify({
          factorId,
          challengeId,
          code,
        });

      if (verifyError) throw verifyError;

      const { data: aalData, error: aalError } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

      if (aalError) throw aalError;

      if (aalData.currentLevel !== "aal2") {
        throw new Error("Verifica a due fattori non completata.");
      }

      window.location.assign(destination);
    } catch (err) {
      setError(err.message || "Codice non valido. Riprova.");
      setCode("");
      setBusy(false);
    }
  }

  if (factorId && challengeId) {
    return (
      <AuthLayout
        icon={ShieldCheck}
        title="Two-factor authentication"
        subtitle="Enter the 6-digit code from your authenticator app"
      >
        <AuthError>{error}</AuthError>

        <form onSubmit={verifyCode} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mfa-code">Authentication code</Label>
            <Input
              id="mfa-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              maxLength={6}
              placeholder="000000"
              value={code}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              className="h-12 text-center text-xl tracking-[0.4em]"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12"
            disabled={busy || code.length !== 6}
          >
            {busy ? "Verifying..." : "Verify"}
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full h-11"
            disabled={busy}
            onClick={async () => {
              await supabase.auth.signOut();
              setFactorId(null);
              setChallengeId(null);
              setCode("");
              setError("");
            }}
          >
            Back to login
          </Button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={LogIn}
      title="Welcome back"
      subtitle="Log in to your account"
    >
      <GoogleButton returnTo={returnTo} onError={setError} />

      <OrDivider />

      <AuthError>{error}</AuthError>

      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              className="h-12 pl-10"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <AuthLink
              to="/forgot-password"
              returnTo={returnTo}
              className="text-xs text-primary hover:underline"
            >
              Forgot password?
            </AuthLink>
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 pl-10"
              required
            />
          </div>
        </div>

        <SubmitButton busy={busy} busyLabel="Logging in...">
          Log in
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <AuthLink to="/register" returnTo={returnTo}>
          Create one
        </AuthLink>
      </p>
    </AuthLayout>
  );
}
