
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Save, RefreshCw } from "lucide-react";
import { supabase } from "@/lib/supabase";

const GROUPS = [
  { value: "brand", label: "Brand e testi" },
  { value: "contatti", label: "Contatti" },
  { value: "social", label: "Social" },
  { value: "legale", label: "Dati legali" },
];

const LONG_TEXT_KEYS = [
  "brand_description",
  "home_description",
];

export const Route = createFileRoute("/_authed/admin/contenuti")({
  component: AdminContent,
});

function AdminContent() {
  const [records, setRecords] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [savedKey, setSavedKey] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState("");
  const [loadError, setLoadError] = useState("");

  const load = async () => {
    setLoading(true);
    setLoadError("");

    const { data, error } = await supabase
      .from("site_content")
      .select("*")
      .order("group", { ascending: true })
      .order("key", { ascending: true });

    if (error) {
      console.error("Errore caricamento contenuti:", error);
      setLoadError(error.message);
      setLoading(false);
      return;
    }

    const items = data ?? [];
    setRecords(items);

    const initial = {};
    items.forEach((item) => {
      initial[item.key] = item.value ?? "";
    });

    setDrafts(initial);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (record) => {
    setSavingKey(record.key);

    const { error } = await supabase
      .from("site_content")
      .update({
        value: drafts[record.key] ?? "",
      })
      .eq("id", record.id);

    if (error) {
      console.error("Errore salvataggio contenuto:", error);
      window.alert(`Errore durante il salvataggio: ${error.message}`);
      setSavingKey("");
      return;
    }

    setRecords((prev) =>
      prev.map((item) =>
        item.id === record.id
          ? { ...item, value: drafts[record.key] ?? "" }
          : item
      )
    );

    setSavedKey(record.key);
    setSavingKey("");

    window.setTimeout(() => {
      setSavedKey((current) =>
        current === record.key ? "" : current
      );
    }, 2500);
  };

  const hasChanges = (record) =>
    (drafts[record.key] ?? "") !== (record.value ?? "");

  return (
    <div>
      <h1 className="font-heading text-3xl font-medium text-deep">
        Contenuti del sito
      </h1>

      <p className="mt-1.5 max-w-[62ch] text-[13px] leading-relaxed text-muted-foreground">
        Gestisci testi, recapiti, collegamenti social e dati legali del sito
        direttamente da questa sezione.
      </p>

      {loading ? (
        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <RefreshCw className="h-4 w-4 animate-spin" />
          Caricamento contenuti...
        </div>
      ) : loadError ? (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-medium">Impossibile caricare i contenuti.</p>
          <p className="mt-1">{loadError}</p>
          <button
            type="button"
            onClick={load}
            className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-xs text-white"
          >
            Riprova
          </button>
        </div>
      ) : records.length === 0 ? (
        <div className="mt-6 rounded-xl border border-deep/10 bg-white p-5">
          <p className="text-sm font-medium text-deep">
            Nessun contenuto disponibile.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            La tabella site_content non contiene ancora record.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {GROUPS.map((group) => {
            const items = records.filter(
              (record) => (record.group || "brand") === group.value
            );

            return (
              <section key={group.value}>
                <h2 className="text-[11px] uppercase tracking-[0.14em] text-deep/50">
                  {group.label}
                </h2>

                {items.length === 0 ? (
                  <p className="mt-3 rounded-xl border border-dashed border-deep/15 p-4 text-xs text-muted-foreground">
                    Nessun campo presente in questo gruppo.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {items.map((record) => {
                      const changed = hasChanges(record);
                      const longText = LONG_TEXT_KEYS.includes(record.key);

                      return (
                        <div
                          key={record.id}
                          className="rounded-2xl border border-deep/10 bg-white p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <label
                              className="text-[13px] font-medium text-deep"
                              htmlFor={record.key}
                            >
                              {record.label || record.key}
                            </label>

                            <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                              {record.key}
                            </span>
                          </div>

                          {record.hint && (
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              {record.hint}
                            </p>
                          )}

                          <div className="mt-3 flex flex-col gap-2">
                            {longText ? (
                              <textarea
                                id={record.key}
                                rows={5}
                                value={drafts[record.key] ?? ""}
                                onChange={(event) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [record.key]: event.target.value,
                                  }))
                                }
                                className="w-full resize-y rounded-xl border border-deep/15 bg-ivory px-3 py-3 text-[13px] leading-relaxed text-deep outline-none focus:border-forest"
                              />
                            ) : (
                              <input
                                id={record.key}
                                type="text"
                                value={drafts[record.key] ?? ""}
                                onChange={(event) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [record.key]: event.target.value,
                                  }))
                                }
                                className="w-full rounded-xl border border-deep/15 bg-ivory px-3 py-2.5 text-[13px] text-deep outline-none focus:border-forest"
                              />
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span className="text-[11px] text-muted-foreground">
                                {changed
                                  ? "Modifiche non salvate"
                                  : savedKey === record.key
                                    ? "Salvato correttamente"
                                    : "Contenuto aggiornato"}
                              </span>

                              <button
                                type="button"
                                onClick={() => save(record)}
                                disabled={!changed || savingKey === record.key}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] text-ivory transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                {savingKey === record.key ? (
                                  <>
                                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                                    Salvataggio...
                                  </>
                                ) : savedKey === record.key && !changed ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    Salvato
                                  </>
                                ) : (
                                  <>
                                    <Save className="h-3.5 w-3.5" />
                                    Salva
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
