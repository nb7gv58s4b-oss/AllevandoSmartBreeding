
import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { currentUrl } from "@/lib/authReturnTo";

/**
 * Recupera la sessione dell'utente da Supabase.
 * Gli utenti non autenticati vengono restituiti con user: null.
 */
export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) {
      throw sessionError;
    }

    if (!session) {
      return { user: null, error: null };
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      if (userError.status === 401 || userError.status === 403) {
        return { user: null, error: null };
      }

      throw userError;
    }

    if (!user) {
      return { user: null, error: null };
    }

    return {
      user: {
        ...user,
        role: user.app_metadata?.role ?? null,
      },
      error: null,
    };
  },
  staleTime: Infinity,
  retry: false,
});

const AuthContext = createContext(null);

/**
 * Gestione della sessione Supabase lato client.
 */
export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);

  const value = useMemo(
    () => ({
      user: data?.user ?? null,
      isAuthenticated: !!data?.user,
      isLoadingAuth: isPending,

      authError:
        data?.error ??
        (error
          ? {
              type: "unknown",
              message: error.message ?? "Failed to load session",
            }
          : null),

      refresh: () =>
        queryClient.fetchQuery({
          ...authQuery,
          staleTime: 0,
        }),

      logout: async () => {
        await supabase.auth.signOut();

        queryClient.setQueryData(authQuery.queryKey, {
          user: null,
          error: null,
        });

        window.location.href = "/login";
      },

      navigateToLogin: () => {
        const returnTo = encodeURIComponent(currentUrl());
        window.location.href = `/login?returnTo=${returnTo}`;
      },
    }),
    [data, error, isPending, queryClient],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within <AuthProvider>");
  }

  return ctx;
}
