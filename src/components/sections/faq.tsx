import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const faqs = [
  {
    q: "How fast can I get a SIP trunk up and running?",
    a: "Most customers are making calls within an hour. Provide your IP and codec preferences, we provision the trunk, and you point your PBX to our SBC.",
  },
  {
    q: "Do AI voice agents work in Thai and English?",
    a: "Yes — our AI agents are multilingual out of the box. Thai, English, and a growing list of regional languages, with natural-sounding voices.",
  },
  {
    q: "Can the AI agent transfer to a human?",
    a: "Of course. Define escalation rules and the agent will warm-transfer to your team or leave the call with a structured summary in your CRM.",
  },
  {
    q: "What numbers can I get?",
    a: "Thai 1800 toll-free, fixed lines (02), and mobile DIDs (06/08/09), plus international numbers in 70+ countries.",
  },
  {
    q: "Is the platform secure?",
    a: "All signaling is over TLS, media over SRTP. We support IP whitelisting, MFA on the portal, and VPN interconnect for enterprise accounts.",
  },
];

export function Faq() {
  return (
    <section className="border-b border-border/60 bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Badge variant="outline" className="mb-3 rounded-full">
            FAQ
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Questions, answered
          </h2>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-base">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
