"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { submitContact } from "@/lib/contact";

// Formulaire de contact branché sur FidélityApp : le message arrive dans
// « Messages » du dashboard du commerçant et par email (il répond directement).
// Protections côté FidélityApp : champ piège, limite par email et par commerce.
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  // Anti-robots : temps passé sur le formulaire (un humain met plusieurs secondes)
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const get = (key: string) => String(form.get(key) ?? "").trim();
    const payload = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      subject: get("subject"),
      message: get("message"),
      website: get("website"),
      elapsedMs: Date.now() - openedAt.current,
    };
    if (!payload.name || !payload.email || payload.message.length < 2) {
      setStatus("error");
      setError("Merci d'indiquer votre nom, votre email et votre message.");
      return;
    }
    setStatus("sending");
    const result = await submitContact(payload);
    if (result.ok) {
      element.reset();
      setStatus("sent");
    } else {
      setStatus("error");
      setError(result.error);
    }
  }

  if (status === "sent") {
    return (
      <p className="form-success" role="status">
        Merci, votre message est bien envoyé. Nous vous répondons rapidement par email.
      </p>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>Nom *</span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span>Email *</span>
          <input name="email" type="email" autoComplete="email" required maxLength={320} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Téléphone (facultatif)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </label>
        <label>
          <span>Objet (facultatif)</span>
          <input name="subject" maxLength={150} />
        </label>
      </div>
      <label>
        <span>Message *</span>
        <textarea name="message" rows={6} required maxLength={5000} />
      </label>
      {/* Champ piège : invisible pour les humains, rempli par les robots */}
      <div className="form-hp" aria-hidden="true">
        <label>
          Site web <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-legal">
        Vos coordonnées servent uniquement à vous répondre.{" "}
        <Link href="/politique-de-confidentialite">En savoir plus</Link>
      </p>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Envoi…" : "Envoyer le message"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
