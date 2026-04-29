import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Cta() {
  return (
    <section className="border-b border-border/60 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-indigo-600 to-violet-600 px-8 py-16 text-primary-foreground md:px-16">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="relative mx-auto max-w-2xl text-center">
            <PhoneCall className="mx-auto mb-4 h-10 w-10 opacity-80" />
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Ready to cut your voice bills by 70%?
            </h2>
            <p className="mt-4 text-base opacity-90 sm:text-lg">
              Spin up SIP trunks, DIDs, SMS, and AI voice agents from one
              dashboard. Talk to us in under a minute.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="#ai-voice"
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "h-11 rounded-full px-6 text-sm",
                )}
              >
                Try AI voice demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-11 rounded-full border-white/30 bg-transparent px-6 text-sm text-white hover:bg-white/10 hover:text-white",
                )}
              >
                Book a demo call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
