"use client";

import * as React from "react";
import {
  Phone,
  PhoneOff,
  Mic,
  Bot,
  Sparkles,
  Calendar,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Turn = { role: "agent" | "caller"; text: string; t: string };

const useCases = [
  {
    icon: Calendar,
    title: "Appointment booking",
    desc: "AI agents call leads, qualify intent, and book straight into your calendar.",
  },
  {
    icon: Headphones,
    title: "24/7 customer support",
    desc: "Handle inbound calls, answer FAQs, and escalate to humans only when needed.",
  },
  {
    icon: Sparkles,
    title: "Outbound campaigns",
    desc: "Run thousands of personalized voice conversations without growing the team.",
  },
];

const demoScript: Turn[] = [
  { role: "agent", text: "Hi, this is Aria from Tecknovate. Is now a good time?", t: "00:02" },
  { role: "caller", text: "Sure, what's this about?", t: "00:05" },
  { role: "agent", text: "We help teams cut voice and SMS bills by over 70% with SIP trunking. Are you using a PBX today?", t: "00:08" },
  { role: "caller", text: "Yes, we're on a legacy 3CX setup.", t: "00:14" },
  { role: "agent", text: "Perfect — we can connect to 3CX in minutes. Want me to book a 15-minute call with our solutions team?", t: "00:18" },
  { role: "caller", text: "Yeah, Thursday afternoon works.", t: "00:24" },
  { role: "agent", text: "Booked for Thursday at 3 PM. You'll get a confirmation by SMS. Have a great day!", t: "00:28" },
];

export function AiVoice() {
  const [callState, setCallState] = React.useState<"idle" | "ringing" | "live" | "ended">("idle");
  const [transcript, setTranscript] = React.useState<Turn[]>([]);
  const [phone, setPhone] = React.useState("+66 ");

  React.useEffect(() => {
    if (callState !== "live") return;
    setTranscript([]);
    let i = 0;
    const interval = setInterval(() => {
      if (i >= demoScript.length) {
        clearInterval(interval);
        setCallState("ended");
        return;
      }
      setTranscript((t) => [...t, demoScript[i]]);
      i += 1;
    }, 1800);
    return () => clearInterval(interval);
  }, [callState]);

  const startCall = () => {
    setCallState("ringing");
    setTimeout(() => setCallState("live"), 1400);
  };
  const endCall = () => setCallState("ended");
  const reset = () => {
    setCallState("idle");
    setTranscript([]);
  };

  return (
    <section
      id="ai-voice"
      className="relative overflow-hidden border-b border-border/60 py-20 md:py-28"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-accent/40 to-transparent" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <Badge className="mb-3 gap-1.5 rounded-full">
            <Sparkles className="h-3 w-3" /> New
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            AI voice calling, on your numbers
          </h2>
          <p className="mt-4 text-muted-foreground">
            Build human-like voice agents that talk to customers in natural
            language. Plug into your existing DIDs and SIP trunks — no rip and
            replace.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Demo card */}
          <Card className="relative overflow-hidden border-border/60 p-6 lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Bot className="h-5 w-5" />
                  {callState === "live" && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold">Aria · AI Voice Agent</div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        callState === "live"
                          ? "bg-emerald-500"
                          : callState === "ringing"
                          ? "bg-amber-500 animate-pulse"
                          : "bg-muted-foreground/40"
                      }`}
                    />
                    {callState === "idle" && "Ready"}
                    {callState === "ringing" && "Dialing…"}
                    {callState === "live" && "On call"}
                    {callState === "ended" && "Call ended"}
                  </div>
                </div>
              </div>
              {callState === "live" && (
                <div className="flex h-8 items-end gap-0 text-primary animate-wave">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span key={i} />
                  ))}
                </div>
              )}
            </div>

            {callState === "idle" && (
              <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center">
                <Mic className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Enter a number and click <span className="font-medium text-foreground">Start AI call</span> to see a live transcript demo.
                </p>
                <div className="mx-auto mt-4 flex max-w-sm gap-2">
                  <Input
                    placeholder="+66 8X XXX XXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Button onClick={startCall} className="gap-2">
                    <Phone className="h-4 w-4" /> Start AI call
                  </Button>
                </div>
              </div>
            )}

            {(callState === "ringing" || callState === "live" || callState === "ended") && (
              <>
                <div className="mb-4 flex items-center justify-between rounded-lg border bg-muted/30 px-4 py-2.5 text-sm">
                  <span className="font-mono text-muted-foreground">{phone || "+66 8X XXX XXXX"}</span>
                  {callState === "live" || callState === "ringing" ? (
                    <Button size="sm" variant="destructive" onClick={endCall} className="gap-1.5">
                      <PhoneOff className="h-3.5 w-3.5" /> End
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" onClick={reset}>
                      New call
                    </Button>
                  )}
                </div>

                <div className="h-72 space-y-3 overflow-y-auto rounded-lg border border-border/60 bg-background p-4">
                  {callState === "ringing" && (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      Connecting over SIP trunk…
                    </div>
                  )}
                  {transcript.map((turn, i) => (
                    <div
                      key={i}
                      className={`flex gap-3 ${
                        turn.role === "agent" ? "" : "flex-row-reverse"
                      }`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                          turn.role === "agent"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        {turn.role === "agent" ? "AI" : "C"}
                      </div>
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                          turn.role === "agent"
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        <div>{turn.text}</div>
                        <div className="mt-1 text-[10px] opacity-60">{turn.t}</div>
                      </div>
                    </div>
                  ))}
                  {callState === "ended" && transcript.length > 0 && (
                    <div className="pt-2 text-center text-xs text-muted-foreground">
                      Call summary, recording, and structured fields delivered to your webhook.
                    </div>
                  )}
                </div>
              </>
            )}
          </Card>

          {/* Use cases */}
          <div className="space-y-4 lg:col-span-2">
            {useCases.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="p-5 transition-colors hover:border-primary/30">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              </Card>
            ))}
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 w-full justify-between px-4 text-sm",
              )}
            >
              Talk to a voice AI specialist
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
