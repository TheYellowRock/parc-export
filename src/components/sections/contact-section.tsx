"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  fullName: z.string().min(2, "Champ requis"),
  company: z.string().min(2, "Champ requis"),
  email: z.string().email("Email invalide"),
  vehicleCount: z.string().min(1, "Sélection requise"),
  message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const vehicleCounts = [
  { value: "3-5", label: "3 à 5 unités" },
  { value: "6-15", label: "6 à 15 unités" },
  { value: "16-30", label: "16 à 30 unités" },
  { value: "30+", label: "Plus de 30 unités" },
] as const;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      vehicleCount: "",
      message: "",
    },
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function onSubmit(data: ContactFormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="grid lg:grid-cols-2 border-t border-[#d4cfc5]"
    >
      {/* Left */}
      <div className="px-8 py-28 md:px-16 bg-[#f5f2ec] border-b border-[#d4cfc5] lg:border-b-0 lg:border-r">
        <p className="font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#6b6b6b] mb-4">
          Contact
        </p>
        <h2 className="font-heading text-[clamp(2.5rem,4vw,3.8rem)] leading-none tracking-[0.02em] text-[#0e0e0e] mb-8">
          Parlons<br />de votre parc.
        </h2>
        <p className="font-sans text-[1rem] leading-[1.75] text-[#3a3a3a] max-w-[420px] mb-6">
          Vous avez des unités à céder cette année — renouvellement de flotte, réduction
          d&apos;activité, ou simplement des tracteurs qui travaillent moins. Envoyez-nous la
          liste et nous revenons vers vous sous 72h avec une offre chiffrée.
        </p>
        <p className="font-sans text-[1rem] leading-[1.75] text-[#3a3a3a] max-w-[420px] mb-10">
          Pas de visite préalable obligatoire. Pas de rapport d&apos;expertise à commander. Juste
          une liste et une réponse rapide.
        </p>

        <div className="border-t border-[#d4cfc5]">
          <div className="flex flex-col gap-0.5 py-5 border-b border-[#d4cfc5]">
            <span className="font-sans text-[0.72rem] font-medium tracking-[0.15em] uppercase text-[#6b6b6b]">
              Email
            </span>
            <a
              href="mailto:contact@parc-export.com"
              className="font-sans text-[1rem] text-[#0e0e0e] hover:underline"
            >
              contact@parc-export.com
            </a>
          </div>
          <div className="flex flex-col gap-0.5 py-5 border-b border-[#d4cfc5]">
            <span className="font-sans text-[0.72rem] font-medium tracking-[0.15em] uppercase text-[#6b6b6b]">
              Zone d&apos;intervention
            </span>
            <span className="font-sans text-[1rem] text-[#0e0e0e]">France métropolitaine</span>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="px-8 py-28 md:px-16 bg-[#ede9e1]">
        <p className="font-heading text-[2rem] tracking-[0.04em] text-[#0e0e0e] mb-8">
          Demande d&apos;offre rapide
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
          <Field label="Nom & Prénom" htmlFor="fullName" error={errors.fullName?.message}>
            <Input
              id="fullName"
              autoComplete="name"
              placeholder="Jean Dupont"
              className="bg-[#f5f2ec] border-[#d4cfc5] focus:border-[#0e0e0e]"
              {...register("fullName")}
            />
          </Field>

          <Field label="Entreprise" htmlFor="company" error={errors.company?.message}>
            <Input
              id="company"
              placeholder="Transports Dupont SAS"
              className="bg-[#f5f2ec] border-[#d4cfc5] focus:border-[#0e0e0e]"
              {...register("company")}
            />
          </Field>

          <Field label="Email professionnel" htmlFor="email" error={errors.email?.message}>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="j.dupont@transports-dupont.fr"
              className="bg-[#f5f2ec] border-[#d4cfc5] focus:border-[#0e0e0e]"
              {...register("email")}
            />
          </Field>

          <Field
            label="Nombre d'unités à céder"
            error={errors.vehicleCount?.message}
          >
            <Controller
              name="vehicleCount"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value || null}
                  onValueChange={(v) => field.onChange(v ?? "")}
                >
                  <SelectTrigger id="vehicleCount" className="w-full bg-[#f5f2ec] border-[#d4cfc5]">
                    <SelectValue placeholder="Sélectionner..." />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicleCounts.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>

          <Field label="Informations complémentaires (optionnel)" htmlFor="message">
            <Textarea
              id="message"
              rows={3}
              placeholder="Marques, années, kilométrages approximatifs..."
              className="bg-[#f5f2ec] border-[#d4cfc5] focus:border-[#0e0e0e]"
              {...register("message")}
            />
          </Field>

          {status === "success" ? (
            <p className="font-sans text-sm text-[#0e0e0e]">
              Demande envoyée. Nous revenons vers vous sous 72h.
            </p>
          ) : null}
          {status === "error" ? (
            <p className="font-sans text-sm text-destructive">
              Envoi impossible. Réessayez ou écrivez à contact@parc-export.com
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#0e0e0e] text-[#f5f2ec] font-sans text-[0.8rem] font-medium tracking-[0.15em] uppercase py-[1.1rem] hover:bg-[#2a2a2a] transition-colors disabled:opacity-50 mt-1"
          >
            Envoyer la demande
          </button>

          <p className="font-sans text-[0.75rem] text-[#6b6b6b] leading-[1.5]">
            Réponse sous 72h ouvrées. Aucun engagement de votre part à ce stade.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label
        htmlFor={htmlFor}
        className="font-sans text-[0.72rem] font-medium tracking-[0.12em] uppercase text-[#6b6b6b]"
      >
        {label}
      </Label>
      {children}
      {error ? (
        <p className="font-sans text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
