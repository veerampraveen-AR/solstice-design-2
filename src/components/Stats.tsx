import { motion, useSpring, useTransform, useMotionValue } from "motion/react";
import { useEffect } from "react";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);

  useEffect(() => {
    const timer = setTimeout(() => {
      count.set(value);
    }, 500);
    return () => clearTimeout(timer);
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
}

export default function Stats() {
  const stats = [
    { label: "Projects Completed", value: 120, suffix: "+" },
    { label: "Years of Experience", value: 8, suffix: "+" },
    { label: "Cities Reimagined", value: 15, suffix: "+" },
    { label: "Client Satisfaction", value: 100, suffix: "%" },
  ];

  return (
    <section className="py-32 bg-brand-cream border-y border-brand-divider-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl md:text-7xl font-serif text-brand-espresso mb-4">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-text/60">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
