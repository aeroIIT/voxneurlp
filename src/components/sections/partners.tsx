import { Badge } from "@/components/ui/badge";

const partners = [
  "Cisco",
  "Asterisk",
  "3CX",
  "FreePBX",
  "Yeastar",
  "Grandstream",
  "Avaya",
  "Twilio",
];

export function Partners() {
  return (
    <section id="partners" className="border-b border-border/60 py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 text-center">
          <Badge variant="outline" className="mb-3 rounded-full">
            Partners & integrations
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Works with the PBX and CRM stack you already use
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {partners.map((p) => (
            <div
              key={p}
              className="flex h-20 items-center justify-center bg-background text-sm font-semibold tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
