import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  Mail,
  Instagram,
  Facebook,
  Phone,
  MessageCircle,
} from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { supabase } from "@/lib/supabase";

const CONTACT_EMAIL = "info@allevandosmartbreeding.it";

// Inserisci il numero completo con prefisso internazionale, ad esempio +39...
const CONTACT_PHONE = "";

// Inserisci lo stesso numero senza +, spazi o trattini, ad esempio 393331234567.
const WHATSAPP_NUMBER = "";

const EMPTY_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  privacy_consent: false,
};

export const Route = createFileRoute("/_site/contatti")({
  head: () => ({
    meta: [
      { title: "Contatti | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Contatta ALLEVANDO Smart Breeding™ per informazioni sulle Smart Card NFC, sui kit e sul gestionale. Risposta entro 24 ore.",
      },
      { property: "og:title", content: "Contatti — ALLEVANDO Smart Breeding™" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [emailWarning, setEmailWarning] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSent(false);
    setEmailWarning(false);

    if (submitting) return;

    if (!form.privacy_consent) {
      setError("Per inviare il messaggio devi accettare l'informativa privacy.");
      return;
    }

    setSubmitting(true);

    try {
      const name = form.name.trim();
      const email = form.email.trim();
      const subject = form.subject.trim();
      const message = form.message.trim();

      const { error: insertError } = await supabase
        .from("contact_messages")
        .insert({
          name,
          email,
          subject: subject || null,
          message,
          privacy_consent: true,
          status: "nuovo",
        });

      if (insertError) {
        console.error("Errore salvataggio messaggio:", insertError);
        throw new Error(
