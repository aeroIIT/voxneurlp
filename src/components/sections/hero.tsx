"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const messages = ["Hi there.", "Aria here.", "Let's talk."];

const TYPING_SPEED = 100;
const DELETING_SPEED = 50;
const PAUSE_BEFORE_DELETE = 2000;

function TypingMessages() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = messages[index];
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), PAUSE_BEFORE_DELETE);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % messages.length);
      }, TYPING_SPEED);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          );
        },
        deleting ? DELETING_SPEED : TYPING_SPEED,
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index]);

  return (
    <div className="absolute bottom-[32%] left-[48.5%] z-30 flex w-[110px] -translate-x-1/2 justify-start text-left sm:w-[130px] md:left-[47.5%] lg:left-[48.5%]">
      <span className="min-h-[1.5em] break-words font-nokia text-[10px] leading-tight text-[#2A3616] sm:text-[14px]">
        {text}
        <motion.span
          className="ml-1 inline-block h-3 w-1.5 bg-[#2A3616] align-middle"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#F3F4ED] pt-24 md:pt-32"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_054418_a6d194f0-ac86-4df9-abe5-ded73e596d7c.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 z-0 bg-white/5" />

      <TypingMessages />

      <div className="pointer-events-none relative z-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-instrument text-[38px] leading-[0.85] tracking-tight text-[#1a1a1a] md:text-[56px] lg:text-[72px]"
        >
          Voice infra.
          <br />
          Pays for itself.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-xl font-sans text-[16px] font-normal leading-relaxed text-[#1a1a1a]/70 md:text-[18px]"
        >
          Save 70%+ on voice and SMS with SIP trunking, DID numbers, and AI
          voice agents on call 24/7.
        </motion.div>
      </div>
    </section>
  );
}
