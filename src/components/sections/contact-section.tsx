"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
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
  phone: z.string().min(6, "Champ requis"),
  vehicleType: z.string().min(1, "Sélection requise"),
  vehicleCount: z.string().min(1, "Sélection requise"),
  averageYear: z.string().min(1, "Sélection requise"),
  averageMileage: z.string().min(1, "Sélection requise"),
  message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const vehicleTypes = [
  { value: "tracteurs", label: "Tracteurs routiers" },
  { value: "porteurs", label: "Porteurs" },
  { value: "utilitaires", label: "Véhicules utilitaires" },
  { value: "mixte", label: "Mixte" },
] as const;

const vehicleCounts = [
  { value: "5-10", label: "5-10" },
  { value: "10-20", label: "10-20" },
  { value: "20-35", label: "20-35" },
  { value: "35-50", label: "35-50" },
  { value: "50-plus", label: "50+" },
] as const;

const averageYears = [
  { value: "avant-2018", label: "Avant 2018" },
  { value: "2018-2020", label: "2018-2020" },
  { value: "2020-2022", label: "2020-2022" },
  { value: "2022+", label: "2022+" },
] as const;

const averageMileages = [
  { value: "moins-500k", label: "Moins de 500k km" },
  { value: "500k-800k", label: "500k-800k km" },
  { value: "plus-800k", label: "Plus de 800k km" },
] as const;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      vehicleType: "",
      vehicleCount: "",
      averageYear: "",
      averageMileage: "",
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
    <section id="contact" className="bg-white px-8 py-32 md:px-16 md:py-40">
      <div className="mx-auto max-w-7xl">
        <p className="mb-16 font-sans text-xs tracking-[0.3em] text-[#0a0a0a] uppercase">
          Contact
        </p>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="font-heading max-w-sm text-6xl leading-none tracking-wide text-[#0a0a0a] uppercase md:text-7xl">
              Obtenez une offre gratuite.
            </h2>
            <p className="mt-6 max-w-xs font-sans text-base leading-relaxed text-[#444444]">
              Remplissez ce formulaire. Nous analysons votre parc et revenons
              vers vous sous 48 heures.
            </p>
            <div className="mt-10 flex flex-col gap-3 font-sans text-sm text-[#888888]">
              <span>contact@parc-export.com</span>
              <span>Disponible 7j/7</span>
              <span>Transactions confidentielles</span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
            noValidate
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Nom complet"
                htmlFor="fullName"
                error={errors.fullName?.message}
              >
                <Input id="fullName" autoComplete="name" {...register("fullName")} />
              </Field>
              <Field
                label="Société de transport"
                htmlFor="company"
                error={errors.company?.message}
              >
                <Input id="company" {...register("company")} />
              </Field>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Email professionnel"
                htmlFor="email"
                error={errors.email?.message}
              >
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register("email")}
                />
              </Field>
              <Field
                label="Téléphone direct"
                htmlFor="phone"
                error={errors.phone?.message}
              >
                <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} />
              </Field>
            </div>

            <Field label="Type de véhicules" error={errors.vehicleType?.message}>
              <Controller
                name="vehicleType"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value || null}
                    onValueChange={(v) => field.onChange(v ?? "")}
                  >
                    <SelectTrigger id="vehicleType" className="w-full">
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {vehicleTypes.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Nombre de véhicules à céder" error={errors.vehicleCount?.message}>
                <Controller
                  name="vehicleCount"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value || null}
                      onValueChange={(v) => field.onChange(v ?? "")}
                    >
                      <SelectTrigger id="vehicleCount" className="w-full">
                        <SelectValue placeholder="Sélectionner" />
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
              <Field label="Année moyenne" error={errors.averageYear?.message}>
                <Controller
                  name="averageYear"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value || null}
                      onValueChange={(v) => field.onChange(v ?? "")}
                    >
                      <SelectTrigger id="averageYear" className="w-full">
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        {averageYears.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </div>

            <Field label="Kilométrage moyen" error={errors.averageMileage?.message}>
              <Controller
                name="averageMileage"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value || null}
                    onValueChange={(v) => field.onChange(v ?? "")}
                  >
                    <SelectTrigger id="averageMileage" className="w-full">
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {averageMileages.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            <Field label="Message (optionnel)" htmlFor="message">
              <Textarea id="message" rows={4} {...register("message")} />
            </Field>

            {status === "success" ? (
              <p className="font-sans text-sm text-[#0a0a0a]">
                Demande envoyée. Nous revenons vers vous sous 48h.
              </p>
            ) : null}
            {status === "error" ? (
              <p className="font-sans text-sm text-destructive">
                Envoi impossible. Réessayez ou écrivez à contact@parc-export.com
              </p>
            ) : null}

            <Button
              type="submit"
              variant="cta"
              size="lg"
              className="w-full font-sans font-semibold tracking-wide uppercase"
              disabled={isSubmitting}
            >
              Envoyer ma demande
            </Button>
          </form>
        </div>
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
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor} className="font-sans text-sm font-medium text-[#0a0a0a]">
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
