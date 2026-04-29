"use client";

import * as React from "react";
import { MapPin, Phone, Mail, Clock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CONTACT_EMAIL = "info@voxneur.com";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const message = String(data.get("message") || "");

    const subject = `Demo request from ${name}${company ? ` — ${company}` : ""}`;

    const lines: string[] = [];
    lines.push("Hello Voxneur team,");
    lines.push("");
    lines.push(
      "I'd like to request a demo of your voice stack (SIP, DIDs, SMS, and AI voice agents) and discuss how it can fit our use case."
    );
    if (message.trim()) {
      lines.push("");
      lines.push("A bit more about what we're looking for:");
      lines.push(message.trim());
    }
    lines.push("");
    lines.push("Could you please share a few time slots that work for a 30-minute demo call this week or next?");
    lines.push("");
    lines.push("My details:");
    lines.push(`• Name: ${name}`);
    if (company) lines.push(`• Company: ${company}`);
    lines.push(`• Email: ${email}`);
    if (phone) lines.push(`• Phone: ${phone}`);
    lines.push("");
    lines.push("Looking forward to hearing from you.");
    lines.push("");
    lines.push("Best regards,");
    lines.push(name);

    const body = lines.join("\r\n");

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;

    window.setTimeout(() => setIsSubmitting(false), 1500);
  }

  return (
    <section id="contact" className="border-b border-border/60 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Badge variant="outline" className="mb-3 rounded-full">
              Contact
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Let&apos;s build your voice stack
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Talk to our solutions team about SIP, DIDs, SMS, or AI voice
              agents. We&apos;ll get back within one business day.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                <div className="text-sm">
                  <div className="font-medium">Bangkok HQ</div>
                  <div className="text-muted-foreground">
                    23/32 Sorachai Building, 15th Floor, Sukhumvit 63, Bangkok 10110
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-primary" />
                <div className="text-sm">
                  <div className="font-medium">Sales</div>
                  <a href="tel:+6620795222" className="text-muted-foreground hover:text-foreground">
                    +66 2 079 5222
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-primary" />
                <div className="text-sm">
                  <div className="font-medium">Email</div>
                  <a href="mailto:info@voxneur.com" className="text-muted-foreground hover:text-foreground">
                    info@voxneur.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-primary" />
                <div className="text-sm">
                  <div className="font-medium">Hours</div>
                  <div className="text-muted-foreground">
                    Mon – Fri · 8:30 AM – 5:30 PM
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Card className="p-6 md:p-8">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Full name
                  </label>
                  <Input id="name" name="name" placeholder="Jane Doe" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-medium">
                    Company
                  </label>
                  <Input id="company" name="company" placeholder="Acme Co." />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input id="email" name="email" type="email" placeholder="you@company.com" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone
                  </label>
                  <Input id="phone" name="phone" placeholder="+66 ..." />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  How can we help?
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your use case — SIP, DIDs, SMS, or AI voice agents."
                />
              </div>
              <Button
                type="submit"
                className="w-full gap-2 cursor-pointer disabled:cursor-not-allowed"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Opening your email…
                  </>
                ) : (
                  <>
                    Send message <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                By submitting you agree to our Privacy Policy.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
