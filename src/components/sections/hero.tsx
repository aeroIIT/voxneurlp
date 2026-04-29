import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Globe } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="absolute inset-0 bg-radial-fade" />

      <div className="container relative mx-auto px-4 py-20 md:px-6 md:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Badge
            variant="secondary"
            className="mb-6 gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium">
              Now with AI Voice Calling Agents
            </span>
          </Badge>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Voice infrastructure
            <br />
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              that pays for itself.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Save more than{" "}
            <span className="font-semibold text-foreground">
              70% on voice and SMS bills
            </span>{" "}
            with SIP trunking, DID numbers, and SMS APIs — and let our AI
            voice agents handle calls 24/7.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://app.voxneur.ai"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-full px-6 text-sm",
              )}
            >
              Get started
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <Link
              href="#products"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 rounded-full px-6 text-sm",
              )}
            >
              Explore products
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              TLS / SRTP encrypted
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" />
              Global DID coverage
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Native AI agents
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 border-t border-border pt-10 text-center md:grid-cols-4">
          {[
            { v: "70%", l: "Avg. cost savings" },
            { v: "98%", l: "SMS read rate" },
            { v: "99.99%", l: "Network uptime" },
            { v: "24/7", l: "AI voice agents" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-semibold tracking-tight md:text-4xl">
                {s.v}
              </div>
              <div className="mt-1 text-xs text-muted-foreground md:text-sm">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
