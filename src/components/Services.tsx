import { motion } from "motion/react";
import { MoveRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Architectural Design",
    desc: "Bespoke structural design from conceptual site analysis to master planning.",
    tags: ["Residential", "Civic"],
  },
  {
    num: "02",
    title: "Interior Design & Styling",
    desc: "Sculpting the tactile experience through custom furniture and art curation.",
    tags: ["Bespoke", "Furniture"],
  },
  {
    num: "03",
    title: "Space Planning",
    desc: "Optimizing flow and function to ensure every inch of your space has a purpose.",
    tags: ["Ergonomic", "Flow"],
  },
  {
    num: "04",
    title: "Renovation & Remodelling",
    desc: "Breathing new life into existing structures while preserving their soul.",
    tags: ["Restoration", "Modern"],
  },
  {
    num: "05",
    title: "Turnkey Project Execution",
    desc: "End-to-end management from the first sketch to the final brick laid.",
    tags: ["Full-Service", "Global"],
  },
  {
    num: "06",
    title: "3D Visualization & Walkthroughs",
    desc: "Photorealistic previews of your design before construction even begins.",
    tags: ["CGI", "Immersive"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-brand-charcoal text-brand-light-text border-t border-brand-divider-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <h2 className="text-sm uppercase tracking-[0.4em] text-brand-taupe font-bold mb-6">Capabilities</h2>
          <h3 className="text-5xl md:text-7xl font-serif tracking-tighter">
            WHAT WE <span className="italic">ORCHESTRATE</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 divide-y divide-brand-divider-dark">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group py-12 flex flex-col md:flex-row items-baseline gap-8 md:gap-24 cursor-pointer hover:bg-brand-cream/5 px-6 transition-colors duration-500"
            >
              <span className="text-brand-taupe font-serif text-2xl opacity-50 group-hover:opacity-100 transition-opacity">
                {service.num}
              </span>
              
              <div className="flex-1">
                <h4 className="text-3xl md:text-4xl font-serif mb-4 group-hover:translate-x-2 transition-transform duration-500">
                  {service.title}
                </h4>
                <p className="text-brand-light-text/60 max-w-xl font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 md:w-64">
                {service.tags.map((tag) => (
                  <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 border border-brand-light-text/20 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <MoveRight size={32} className="text-brand-taupe" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
