
import { redirect } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { UserNotRegistered } from "@/components/auth/UserNotRegistered";
import { authQuery } from "@/lib/AuthContext";
import { supabase } from "@/lib/supabase";

class NotRegisteredError extends Error {}

export async function requireSignedIn({ context, location }) {
  try {
    const result = await context.queryClient.fetchQuery({
      ...authQuery,
      staleTime: 0,
    });

    if (!result.user) {
      if (result.error?.type === "user_not_registered") {
        throw new NotRegisteredError(result.error.message);
      }

      throw redirect({
        to: "/login",
        search: {
          returnTo: location.href,
          from_url: location.href,
        },
        reloadDocument: true,
      });
    }

    if (result.user.role === "admin") {
      const [
        { data: assurance, error: assuranceError },
        { data: factors, error: factorsError },
      ] = await Promise.all([
        supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        supabase.auth.mfa.listFactors(),
      ]);

      if (assuranceError) throw assuranceError;
      if (factorsError) throw factorsError;

      const hasVerifiedTotp = (factors?.totp ?? []).some(
        (factor) => factor.status === "verified",
      );

      if (
        assurance?.currentLevel !== "aal2" ||
        !hasVerifiedTotp
      ) {
        throw redirect({
          to: "/mfa",
          search: {
            setup: hasVerifiedTotp ? undefined : "1",
            verify: hasVerifiedTotp ? "1" : undefined,
            returnTo: location.href,
          },
          reloadDocument: true,
        });
      }
    }

    return { user: result.user };
  } catch (error) {
    if (error instanceof NotRegisteredError) throw error;
    if (error?.isRedirect) throw error;

    console.error("[AUTH GATE] Errore durante il controllo:", error);
    throw error;
  }
}

export function AuthGateError({ error }) {
  return error instanceof NotRegisteredError
    ? <UserNotRegistered />
    : <DefaultCatchBoundary error={error} />;
}
