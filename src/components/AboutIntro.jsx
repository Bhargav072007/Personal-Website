import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PORTRAIT_URL = "/assets/base44/bhargav-about-image.jpeg";
const GREETINGS = [
  "Hi",
  "नमस्ते",
  "Bonjour",
  "Hola",
  "こんにちは",
  "నమస్తే",
  "안녕하세요",
  "ನಮಸ್ಕಾರ",
  "Hallo",
  "Olá",
  "Привет",
  "Hallo",
];

export default function AboutIntro() {
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    const timer = window.setInterval(() => {
      setGreetingIndex((index) => (index + 1) % GREETINGS.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="pt-10 pb-4 lg:pt-14 lg:pb-4">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
              About
            </p>
            <h1 className="font-serif text-5xl lg:text-7xl tracking-tight text-foreground mb-6">
              <span className="inline-block min-w-[7.5ch]" aria-hidden="true">
                <motion.span
                  key={GREETINGS[greetingIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block"
                >
                  {GREETINGS[greetingIndex]},
                </motion.span>
              </span>
              <span className="sr-only">Hi, </span>
              <span className="block mt-2">
                I am <span className="text-gradient-theme font-serif italic font-medium">Bhargav</span>.
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-5">
              I study Computer Science at Penn State, in the School of Electrical Engineering and Computer Science, and build at the intersection of AI, research, startups, and community impact.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
              My work moves between practical products, student-focused tools, nonprofit initiatives, and research-driven systems. I care about turning ambitious ideas into useful experiences that can reach real people and keep improving over time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="glass glass-media mx-auto max-w-sm rounded-xl p-2">
              <img
                src={PORTRAIT_URL}
                alt="Bhargav Malluvajhula"
                className="relative aspect-[4/5] w-full rounded-lg object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
