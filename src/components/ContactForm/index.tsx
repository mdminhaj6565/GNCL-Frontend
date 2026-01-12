/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type FormState = {
  fullname: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  fullname: "",
  email: "",
  message: "",
};

const validate = (values: FormState) => {
  const errors: Partial<Record<keyof FormState, string>> = {};

  if (!values.fullname.trim()) errors.fullname = "Full name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else {
    // simple email regex
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(values.email)) errors.email = "Please enter a valid email.";
  }
  if (!values.message.trim()) errors.message = "Message is required.";
  else if (values.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters.";

  return errors;
};

const ContactForm = () => {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: any;
  } | null>(null);

  const onChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((s) => ({ ...s, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setStatusMessage(null);
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      // Replace '/api/contact' with your server action or microservice endpoint.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        cache: "no-store",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Submission failed");
      }

      setStatusMessage({
        type: "success",
        text: "Thanks — your message was sent.",
      });
      setForm(initialState);
    } catch (err) {
      setStatusMessage({ type: "error", text: err || "Something went wrong." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className=" text-white">
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <Label htmlFor="fullname">Full name</Label>
          <Input
            id="fullname"
            name="fullname"
            value={form.fullname}
            onChange={onChange("fullname")}
            placeholder="John Doe"
            aria-invalid={!!errors.fullname}
            className="mt-2 bg-white text-black h-14"
          />
          {errors.fullname && (
            <p className="text-sm text-destructive mt-1">{errors.fullname}</p>
          )}
        </div>

        <div className="mb-4">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange("email")}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className="mt-2 bg-white text-black h-14"
          />
          {errors.email && (
            <p className="text-sm text-destructive mt-1">{errors.email}</p>
          )}
        </div>

        <div className="mb-6">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            value={form.message}
            onChange={onChange("message")}
            placeholder="Write your message..."
            rows={6}
            aria-invalid={!!errors.message}
            className="mt-2 bg-white text-black h-38"
          />
          {errors.message && (
            <p className="text-sm text-destructive mt-1">{errors.message}</p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Button type="submit" disabled={isSubmitting} className="w-full h-12">
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>

          {statusMessage && (
            <div
              role="status"
              className={`text-sm ${
                statusMessage.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {statusMessage.text}
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
