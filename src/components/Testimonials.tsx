import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Eleanor Vance",
    location: "Lake Forest, IL",
    quote: "Solstice Design didn't just build a house; they curated light. Every morning I wake up in a space that feels like it was designed for my soul.",
    type: "Residential Project"
  },
  {
    name: "Marcus Thorne",
    location: "Brooklyn, NY",
    quote: "The attention to materiality was staggering. They found a way to make raw concrete feel warm and inviting in our flagship gallery.",
    type: "Commercial Space"
  },
  {
    name: "Sarah Jenkins",
    location: "Austin, TX",
    quote: "Working with the team was seamless. They listened to our stories and translated them into textures and shapes we hadn't even imagined.",
    type: "Interior Remodel"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-brand-cream px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-sm uppercase tracking-[0.4em] text-brand-taupe font-bold mb-6">Testimonials</h2>
          <h3 className="text-4xl md:text-6xl font-serif tracking-tighter">
            REAL WORDS FROM <br />
            <span className="italic">REAL SPACES</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-12 bg-brand-ivory rounded-3xl relative border border-brand-divider-light"
            >
              <Quote className="text-brand-taupe/20 absolute top-8 right-8" size={32} />
              <p className="text-lg leading-relaxed text-brand-text font-light mb-10 italic">
                "{t.quote}"
              </p>
              <div>
                <h4 className="font-serif text-xl">{t.name}</h4>
                <p className="text-[10px] uppercase tracking-widest text-brand-text/40 mt-1">
                  {t.location} — {t.type}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
