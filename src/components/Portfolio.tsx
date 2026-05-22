import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Vesper Residence",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1600585154340-be6199f7e009?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-full md:col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "Onyx Ateliers",
    category: "Interior Design",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1",
  },
  {
    id: 3,
    title: "Gilded Hearth",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1",
  },
  {
    id: 4,
    title: "The Glass House",
    category: "Minimalism",
    image: "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-full md:col-span-1",
  },
  {
    id: 5,
    title: "Ethereal Kitchens",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600607687940-c52af0b43998?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-full md:col-span-1",
  },
];

interface ProjectCardProps {
  project: any;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative group overflow-hidden h-full"
    >
      <div className="absolute inset-0 z-10 bg-brand-charcoal/20 transition-all duration-700 group-hover:bg-brand-charcoal/40" />
      
      <motion.img
        src={project.image}
        alt={project.title}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
        className="w-full h-full object-cover aspect-[4/5] sm:aspect-auto sm:h-full"
      />

      <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 gap-1 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/80 font-medium">
          {project.category}
        </span>
        <h3 className="text-3xl font-serif text-brand-cream flex items-center justify-between">
          {project.title}
          <motion.span 
            initial={{ opacity: 0, scale: 0 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="p-2 rounded-full bg-brand-espresso text-brand-cream"
          >
            <ArrowUpRight size={20} />
          </motion.span>
        </h3>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-brand-ivory px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm uppercase tracking-[0.4em] text-brand-taupe font-bold mb-4">Curated Portfolio</h2>
            <h3 className="text-5xl md:text-7xl font-serif tracking-tighter leading-[0.9]">
              SELECT <span className="italic">WORKS</span> OF ART
            </h3>
          </div>
          <p className="max-w-xs text-sm text-brand-text leading-relaxed font-light">
            Each project is a bespoke journey into the limits of architectural possibility and interior elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-6">
          {projects.map((project, i) => (
            <div key={project.id} className={project.span}>
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
