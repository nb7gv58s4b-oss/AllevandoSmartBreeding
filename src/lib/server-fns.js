
import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Configurazione Supabase mancante");
}

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});

export const listProducts = createServerFn({ method: "GET" }).handler(
  async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("active", true)
      .order("sort_order", { ascending: true })
      .limit(50);

    if (error) {
      throw new Error(`Errore caricamento prodotti: ${error.message}`);
    }

    return data ?? [];
  },
);

export const getProductBySlug = createServerFn({ method: "GET" })
  .validator((input) =>
    z.object({ slug: z.string().min(1).max(140) }).parse(input),
  )
  .handler(async ({ data }) => {
    const { data: product, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", data.slug)
      .eq("active", true)
      .maybeSingle();

    if (error) {
      throw new Error(`Errore caricamento prodotto: ${error.message}`);
    }

    return product ?? null;
  });

export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async () => {
    const { data, error } = await supabase
      .from("site_content")
      .select("key, value")
      .limit(100);

    if (error) {
      throw new Error(`Errore caricamento contenuti: ${error.message}`);
    }

    const map = {};

    for (const record of data ?? []) {
      if (record.key) {
        map[record.key] = record.value ?? "";
      }
    }

    return map;
  },
);

const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  subject: z.string().max(160).optional().default(""),
  message: z.string().min(10).max(4000),
  privacy_consent: z.boolean().refine((value) => value === true, {
    message: "Il consenso privacy è obbligatorio.",
  }),
});

export const submitContact = createServerFn({ method: "POST" })
  .validator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { error } = await supabase.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      subject: data.subject || "Richiesta dal sito",
      message: data.message,
      privacy_consent: true,
      status: "nuovo",
    });

    if (error) {
      throw new Error(`Errore invio messaggio: ${error.message}`);
    }

    return { ok: true };
  });

const orderSchema = z.object({
  customer_name: z.string().min(2).max(120),
  customer_email: z.string().email().max(180),
  phone: z.string().max(40).optional().default(""),
  aviary_name: z.string().max(140).optional().default(""),
  country: z.string().max(80).optional().default(""),
  message: z.string().max(2000).optional().default(""),
  reference: z.string().max(40),
  privacy_consent: z.boolean().refine((value) => value === true, {
    message: "Il consenso privacy è obbligatorio.",
  }),
  newsletter_consent: z.boolean().optional().default(false),
  items: z
    .array(
      z.object({
        name: z.string().min(1).max(160),
        unit: z.string().max(80).optional().default(""),
        quantity: z.number().int().min(1).max(999),
      }),
    )
    .min(1)
    .max(20),
});

export const submitOrderRequest = createServerFn({ method: "POST" })
  .validator((input) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    const { data: record, error } = await supabase
      .from("order_requests")
      .insert({
        reference: data.reference,
        customer_name: data.customer_name,
        customer_email: data.customer_email,
        phone: data.phone,
        aviary_name: data.aviary_name,
        country: data.country,
        message: data.message,
        items: data.items,
        privacy_consent: true,
        newsletter_consent: data.newsletter_consent,
        status: "nuova",
      })
      .select("id")
      .single();

    if (error) {
      throw new Error(`Errore invio richiesta: ${error.message}`);
    }

    return {
      ok: true,
      id: record.id,
      reference: data.reference,
    };
  });
