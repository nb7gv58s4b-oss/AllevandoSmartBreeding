
import { useEffect, useState } from "react";
import { Loader2, ShieldCheck, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { safeReturnTo } from "@/lib/authReturnTo";

export function MfaPage() {
  const returnTo = safeReturnTo();

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("setup");
  const [factorId, setFactorId] = useState(null);
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) throw userError;

        if (!user) {
          window.location.replace(
            `/login?returnTo=${encodeURIComponent("/mfa")}`,
          );
          return;
        }

        if (user.app_metadata?.role !== "admin") {
          window.location.replace(returnTo);
          return;
        }

        const { data, error: factorsError } =
          await supabase.auth.mfa.listFactors();

        if (factorsError) throw factorsError;

        const verifiedFactor = data?.totp?.find(
          (factor) => factor.status === "verified",
        );

        if (!active) return;

        if (verifiedFactor) {
          setFactorId(verifiedFactor.id);
          setMode("verify");
        } else {
          setMode("setup");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Impossibile verificare l'account.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, [returnTo]);

  async function startEnrollment() {
    setError("");
    setBusy(true);

    try {
      const { data: factorsData, error: factorsError } =
        await supabase.auth.mfa.listFactors();

      if (factorsError) throw factorsError;

      const pendingFactors = factorsData?.all?.filter(
        (factor) =>
          factor.factor_type === "totp" &&
          factor.status !== "verified",
      ) ?? [];

      for (const factor of pendingFactors) {
        const { error: removeError } =
          await supabase.auth.mfa.unenroll({
            factorId: factor.id,
          });

        if (removeError) throw removeError;
      }

      const { data, error: enrollError } =
        await supabase.auth.mfa.enroll({
          factorType: "totp",
          friendlyName: "ALLEVANDO Amministratore",
        });

      if (enrollError) throw enrollError;

      setFactorId(data.id);
      setQrCode(data.totp.qr_code);
      setSecret(data.totp.secret);
      setMode("enroll");
    } catch (err) {
      setError(err.message || "Impossibile avviare la configurazione.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(e) {
    e.preventDefault();

    if (!factorId || code.length !== 6) return;

    setError("");
    setBusy(true);

    try {
      const { data: challengeData, error: challengeError } =
        await supabase.auth.mfa.challenge({
          factorId,
        });

      if (challengeError) throw challengeError;

      const { error: verifyError } =
        await supabase.auth.mfa.verify({
          factorId,
          challengeId: challengeData.id,
          code,
        });

      if (verifyError) throw verifyError;

      const { data: aalData, error: aalError } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

      if (aalError) throw aalError;

      if (aalData.currentLevel !== "aal2") {
        throw new Error("Verifica a due fattori non completata.");
      }

      window.location.assign(returnTo);
    } catch (err) {
      setError(err.message || "Codice non valido. Riprova.");
      setCode("");
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-6 rounded-xl border bg-card p-6 shadow-sm">
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <ShieldCheck className="h-7 w-7 text-primary" />
          </div>

          <h1 className="text-2xl font-semibold">
            Two-factor authentication
          </h1>

          <p className="text-sm text-muted-foreground">
            {mode === "setup" || mode === "enroll"
              ? "Protect your administrator account with an authenticator app."
              : "Enter the 6-digit code from your authenticator app."}
          </p>
        </div>

        {error && (
          <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {mode === "setup" && (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
              <Smartphone className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm text-muted-foreground">
                You need an authenticator app, such as Google
                Authenticator, Microsoft Authenticator or Authy.
              </p>
            </div>

            <Button
              className="w-full h-12"
              onClick={startEnrollment}
              disabled={busy}
            >
              {busy && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Configure authenticator
            </Button>
          </div>
        )}

        {mode === "enroll" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Scan this QR code with your authenticator app.
            </p>

            {qrCode && (
              <div className="flex justify-center rounded-lg bg-white p-4">
                <img
                  src={qrCode}
                  alt="Authenticator QR code"
                  className="h-48 w-48"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label>Manual setup key</Label>
              <div className="rounded-md border bg-muted p-3 text-center font-mono text-sm break-all select-all">
                {secret}
              </div>
            </div>

            <form onSubmit={verifyCode} className="space-y-3">
              <Label htmlFor="mfa-enroll-code">
                Enter the 6-digit code
              </Label>
              <Input
                id="mfa-enroll-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(e) =>
                  setCode(
                    e.target.value.replace(/\D/g, "").slice(0, 6),
                  )
                }
                className="h-12 text-center text-xl tracking-[0.4em]"
                required
              />

              <Button
                type="submit"
                className="w-full h-12"
                disabled={busy || code.length !== 6}
              >
                {busy ? "Verifying..." : "Activate two-factor authentication"}
              </Button>
            </form>
          </div>
        )}

        {mode === "verify" && (
          <form onSubmit={verifyCode} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mfa-verify-code">
                Authentication code
              </Label>
              <Input
                id="mfa-verify-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(e) =>
                  setCode(
                    e.target.value.replace(/\D/g, "").slice(0, 6),
                  )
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
          </form>
        )}
      </div>
    </div>
  );
}
