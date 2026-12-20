import { useState, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { IMPACT_METRICS as METRICS } from "@/data/site";

function CountUp({ raw, prefix, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1800, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(raw);
      return;
    }
    motionVal.set(raw);
  }, [inView, raw, motionVal]);

  useEffect(() => {
    return spring.on("change", (v) => setDisplay(Math.round(v)));
  }, [spring]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {prefix}
        {display.toLocaleString("en-US")}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {raw.toLocaleString("en-US")}
        {suffix}
      </span>
    </span>
  );
}

export default function MetricsSection() {
  return (
    <section
      aria-label="Impact metrics"
      className="zari-edge py-16 lg:py-20 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-8 lg:gap-12">
          {METRICS.filter((m) => m.id !== "birthdays").map((metric, i) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center sm:col-span-2 sm:[&:nth-child(4)]:col-start-2 lg:col-span-1 lg:[&:nth-child(4)]:col-start-auto"
            >
              <p className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                <CountUp
                  raw={metric.raw}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </p>
              <p className="text-xs lg:text-sm text-muted-foreground mt-1 leading-snug">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
