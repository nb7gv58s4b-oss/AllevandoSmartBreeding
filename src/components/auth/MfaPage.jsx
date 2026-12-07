
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, ShieldCheck, Copy, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError } from "@/components/auth/parts";
import { supabase } from "@/lib/supabase";
import { safeReturnTo } from "@/lib/authReturnTo";

export function MfaPage() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const returnTo = safeReturnTo();
  const requestedSetup = params.get("setup") === "1";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [factorId, setFactorId] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("verify");

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          window.location.replace(
            `/login?returnTo=${encodeURIComponent(window.location.pathname + window.location.search)}`,
          );
          return;
        }

        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) throw userError;

        if (userData.user?.app_metadata?.role !== "admin") {
          throw new Error(
            "Questa pagina è riservata all'amministratore.",
          );
        }

        const { data: factorsData, error: factorsError } =
          await supabase.auth.mfa.listFactors();

        if (factorsError) throw factorsError;

        const verifiedFactor = (factorsData?.totp ?? []).find(
          (factor) => factor.status === "verified",
        );

        if (!active) return;

        if (verifiedFactor) {
          setFactorId(verifiedFactor.id);
          setMode("verify");
        } else if (requestedSetup) {
          const { data: enrollment, error: enrollmentError } =
            await supabase.auth.mfa.enroll({
              factorType: "totp",
              friendlyName: "ALLEVANDO Amministratore",
            });

          if (enrollmentError) throw enrollmentError;

          if (!active) return;

          setFactorId(enrollment.id);
          setQrCode(enrollment.totp.qr_code);
          setSecret(enrollment.totp.secret);
          setMode("setup");
        } else {
          setMode("setup");
        }
      } catch (err) {
        if (active) setError(err.message || "Errore durante il caricamento.");
      } finally {
        if (active) setLoading(false);
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, []);

  async function verify(e) {
    e.preventDefault();

    if (!factorId || code.length !== 6) return;

    setError("");
    setBusy(true);

    try {
      const { data: challenge, error: challengeError } =
        await supabase.auth.mfa.challenge({ factorId });

      if (challengeError) throw challengeError;

      const { error: verifyError } =
        await supabase.auth.mfa.verify({
          factorId,
          challengeId: challenge.id,
          code,
        });

      if (verifyError) throw verifyError;

      const { data: assurance, error: assuranceError } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

      if (assuranceError) throw assuranceError;

      if (assurance.currentLevel !== "aal2") {
        throw new Error("Verifica a due fattori non completata.");
      }

      window.location.assign(returnTo);
    } catch (err) {
      setError(err.message || "Codice non valido.");
      setCode("");
      setBusy(false);
    }
  }

  async function enroll(e) {
    e.preventDefault();

    if (!factorId || code.length !== 6) return;

    setError("");
    setBusy(true);

    try {
      const { data: challenge, error: challengeError } =
        await supabase.auth.mfa.challenge({ factorId });

      if (challengeError) throw challengeError;

      const { error: verifyError } =
        await supabase.auth.mfa.verify({
          factorId,
          challengeId: challenge.id,
          code,
        });

      if (verifyError) throw verifyError;

      const { data: assurance, error: assuranceError } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

      if (assuranceError) throw assuranceError;

      if (assurance.currentLevel !== "aal2") {
        throw new Error("Configurazione MFA non completata.");
      }

      window.location.assign(returnTo);
    } catch (err) {
      setError(err.message || "Codice non valido. Riprova.");
      setCode("");
      setBusy(false);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.replace("/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <AuthLayout
      icon={ShieldCheck}
      title={mode === "setup" ? "Configure two-factor authentication" : "Two-factor authentication"}
      subtitle={
        mode === "setup"
          ? "Protect your administrator account with an authenticator app"
          : "Enter the 6-digit code from your authenticator app"
      }
    >
      <AuthError>{error}</AuthError>

      {mode === "setup" && !factorId && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Non è stato possibile avviare la configurazione. Ricarica la pagina per riprovare.
          </p>
          <Button
            className="w-full"
            onClick={() => window.location.reload()}
          >
            Riprova
          </Button>
        </div>
      )}

      {mode === "setup" && factorId && (
        <div className="space-y-5">
          <p className="text-sm text-muted-foreground">
            Apri Google Authenticator, Microsoft Authenticator o un'app compatibile e scansiona il codice QR.
          </p>

          {qrCode && (
            <div className="flex justify-center rounded-lg border bg-white p-4">
              <img
                src={qrCode}
                alt="QR code per configurare l'autenticatore"
                className="h-52 w-52"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label>Chiave di configurazione manuale</Label>
            <div className="flex gap-2">
              <Input value={secret} readOnly className="font-mono text-xs" />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => navigator.clipboard.writeText(secret)}
                aria-label="Copia chiave"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <form onSubmit={enroll} className="space-y-3">
            <Label htmlFor="mfa-setup-code">
              Inserisci il codice a 6 cifre generato dall'app
            </Label>
            <Input
              id="mfa-setup-code"
              value={code}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="000000"
              maxLength={6}
              className="h-12 text-center text-xl tracking-[0.4em]"
              required
            />
            <Button
              type="submit"
              className="w-full h-12"
              disabled={busy || code.length !== 6}
            >
              {busy ? "Verifica in corso..." : "Attiva autenticazione a due fattori"}
            </Button>
          </form>
        </div>
      )}

      {mode === "verify" && factorId && (
        <form onSubmit={verify} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mfa-verify-code">Codice di autenticazione</Label>
            <Input
              id="mfa-verify-code"
              value={code}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              placeholder="000000"
              maxLength={6}
              className="h-12 text-center text-xl tracking-[0.4em]"
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full h-12"
            disabled={busy || code.length !== 6}
          >
            {busy ? "Verifica in corso..." : "Verifica"}
          </Button>
        </form>
      )}

      <Button
        type="button"
        variant="ghost"
        className="w-full mt-3"
        onClick={logout}
        disabled={busy}
      >
        <LogOut className="h-4 w-4 mr-2" />
        Esci
      </Button>
    </AuthLayout>
  );
}
