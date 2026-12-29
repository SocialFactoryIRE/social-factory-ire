import { useRef, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

interface ContactDetails { name: string; email: string; subject: string; message: string }
interface JoinDetails { name: string; email: string; interest?: string }

/** Saves a message, then emails it on. If only the email fails, the message is still saved, so it counts as sent. */
export const sendContact = async (details: ContactDetails) => {
  const { error } = await supabase.from("contacts").insert(details);
  if (error) throw error;
  await supabase.functions.invoke("send-contact-email", { body: details }).catch(() => undefined);
};

/** Adds someone to the list, then emails it on. */
export const sendJoin = async ({ name, email, interest }: JoinDetails) => {
  const { error } = await supabase.from("join_submissions").insert({ name, email, interest: interest || null });
  if (error) throw error;
  await supabase.functions.invoke("send-join-email", { body: { name, email, interest: interest || undefined } }).catch(() => undefined);
};

type Values = Record<string, string>;

/**
 * Checks a form, points at the first problem, then sends it.
 * `need` holds the message to show for each field that can't be empty.
 */
export const useSiteForm = (need: Values, send: (values: Values) => Promise<void>) => {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Values>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const problem = (name: string, value: string) => {
    if (!value.trim()) return need[name] ?? "";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()))
      return "That email isn’t complete. It should look like name@example.ie.";
    return "";
  };

  const read = (): Values =>
    Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v).trim()]));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const values = read();
    const found: Values = {};
    for (const name of Object.keys(need)) {
      const message = problem(name, values[name] ?? "");
      if (message) found[name] = message;
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await send(values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const change = (e: FormEvent) => {
    const { name, value } = e.target as HTMLInputElement;
    if (errors[name]) setErrors({ ...errors, [name]: problem(name, value) });
  };

  const field = (name: string, id: string) => ({
    id,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-error` : undefined,
  });

  return { form, errors, status, submit, change, field, reset: () => setStatus("idle") };
};
