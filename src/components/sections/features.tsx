import { CircleDollarSign, Gauge, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const pillars = [
  {
    icon: CircleDollarSign,
    title: "Reasonable price",
    desc: "VoIP replaces PSTN at a fraction of the cost — without sacrificing call quality. Per-second billing, no contracts.",
  },
  {
    icon: Gauge,
    title: "Premium quality",
    desc: "High-capacity carrier servers and direct routes deliver crystal-clear audio with strong availability and reliability.",
  },
  {
    icon: Lock,
    title: "Secure & reliable",
    desc: "End-to-end encrypted VoIP, multi-factor authentication, VPN interconnect, TLS and SRTP for every leg of the call.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden border-b border-border/60 bg-muted/30 py-20 md:py-28"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Badge variant="outline" className="mb-3 rounded-full">
            Why Tecknovate
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Built on three uncompromising pillars
          </h2>
          <p className="mt-4 text-muted-foreground">
            The fundamentals that thousands of customers across Thailand and
            the region rely on every day.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-border/60 bg-background p-8 transition-all hover:border-primary/30 hover:shadow-sm"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/0 ring-1 ring-primary/20">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
