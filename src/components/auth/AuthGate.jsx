
import { redirect } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { UserNotRegistered } from "@/components/auth/UserNotRegistered";
import { authQuery } from "@/lib/AuthContext";

class NotRegisteredError extends Error {}

export async function requireSignedIn({ context, location }) {
  console.log("[AUTH GATE] Controllo accesso:", location.href);

  try {
    console.log("[AUTH GATE] QueryClient:", !!context.queryClient);

    const result = await context.queryClient.fetchQuery({
      ...authQuery,
      staleTime: 0,
    });

    console.log("[AUTH GATE] Risultato autenticazione:", {
      userPresent: !!result.user,
      email: result.user?.email ?? null,
      role: result.user?.role ?? null,
      error: result.error ?? null,
    });

    if (result.user) {
      console.log("[AUTH GATE] Accesso autorizzato");
      return { user: result.user };
    }

    if (result.error?.type === "user_not_registered") {
      throw new NotRegisteredError(result.error.message);
    }

    console.error("[AUTH GATE] Utente non riconosciuto. Ritorno al login.");

    throw redirect({
      to: "/login",
      search: {
        returnTo: location.href,
        from_url: location.href,
      },
      reloadDocument: true,
    });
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
