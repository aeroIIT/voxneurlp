import {
  PhoneOutgoing,
  Hash,
  MessageSquareText,
  Smartphone,
  Cloud,
  Bot,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const products = [
  {
    icon: PhoneOutgoing,
    title: "SIP Trunking",
    desc: "Connect your existing PBX to the world in minutes. Scale capacity instantly without hardware.",
    tag: "Voice",
  },
  {
    icon: Hash,
    title: "DID Service",
    desc: "Thai 1800 toll-free, fixed (02), and mobile (08/09/06) numbers, plus international DIDs.",
    tag: "Numbers",
  },
  {
    icon: MessageSquareText,
    title: "SMS Services",
    desc: "Marketing, OTP, polling, two-way and location-based SMS. 98% messages get read.",
    tag: "Messaging",
  },
  {
    icon: Bot,
    title: "AI Voice Agents",
    desc: "Human-sounding AI agents that book, qualify, and support — on your numbers, 24/7.",
    tag: "New",
    highlight: true,
  },
  {
    icon: Smartphone,
    title: "Mobile App Dev",
    desc: "Senior developers and turn-key teams to ship your iOS and Android apps on time.",
    tag: "Build",
  },
  {
    icon: Cloud,
    title: "Cloud Server",
    desc: "Storage, compute, and managed infrastructure — replace local servers with elastic cloud.",
    tag: "Infra",
  },
];

export function Products() {
  return (
    <section id="products" className="border-b border-border/60 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <Badge variant="outline" className="mb-3 rounded-full">
            Our Products
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            One platform for every conversation
          </h2>
          <p className="mt-4 text-muted-foreground">
            Voice, messaging, numbers, and AI agents — built on a carrier-grade
            backbone with developer-friendly APIs.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map(({ icon: Icon, title, desc, tag, highlight }) => (
            <Card
              key={title}
              className={`group relative overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md ${
                highlight ? "border-primary/40 bg-accent/40" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      highlight
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge
                    variant={highlight ? "default" : "secondary"}
                    className="rounded-full text-[10px] uppercase tracking-wider"
                  >
                    {tag}
                  </Badge>
                </div>
                <CardTitle className="mt-4 text-xl">{title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {desc}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href="#contact"
                  className="text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100"
                >
                  Learn more →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
