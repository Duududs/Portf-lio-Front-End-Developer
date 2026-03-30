import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Palette, Smartphone, Zap, Globe, Database } from "lucide-react";

const skills = [
  {
    icon: Code,
    title: "Frontend",
    description: " Interfaces modernas, imersivas e animadas",
    techs: ["React", "TypeScript", "Next.js", "Tailwind"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Prototipação e criação de interfaces focadas na experiência do usuário.",
    techs: ["Figma", "Canva", "Adobe XD", "Framer"],
  },
  {
    icon: Smartphone,
    title: "Responsivo",
    description: "Experiências perfeitas em qualquer dispositivo.",
    techs: ["Mobile First", "PWA", "Adaptive"],
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Otimização de velocidade, SEO e acessibilidade.",
    techs: ["Core Web Vitals", "SEO", "A11y"],
  },
  {
    icon: Globe,
    title: "Backend",
    description: "Estruturação de dados e integração com serviços.",
    techs: ["REST API", "Node.js", "Banco de Dados"],
  },
  {
    icon: Database,
    title: "Integração com APIs",
    description: "Consumo e integração com APIs para dados dinâmicos.",
    techs: ["REST API", "Fetch", "Axios"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-40"
      ref={ref}
    >
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none font-display text-[9rem] font-bold italic leading-none text-foreground/[0.02] md:block lg:-right-20 lg:text-[18rem]">
        SKILLS
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
            <motion.div
              className="h-px bg-foreground/30"
              initial={{ width: 0 }}
              animate={isInView ? { width: 60 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
            />
            <span className="text-[10px] font-body uppercase tracking-[0.24em] text-foreground/40 sm:text-[11px] sm:tracking-[0.3em]">
              Skills
            </span>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-3xl font-bold text-foreground sm:text-4xl md:text-5xl lg:text-7xl"
            >
              O que eu <span className="italic text-foreground/50">domino</span>
            </motion.h2>
          </div>
        </motion.div>

        <div className="grid gap-px bg-foreground/5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.3 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ backgroundColor: "hsl(348 80% 7%)" }}
              className="group relative cursor-default overflow-hidden bg-background p-6 sm:p-8 lg:p-10"
            >
              <motion.div
                className="absolute top-0 left-0 h-[2px] bg-foreground/30"
                initial={{ width: "0%" }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.6 }}
              />

              <div className="mb-6 flex items-start justify-between sm:mb-8">
                <skill.icon
                  className="w-6 h-6 text-foreground/30 group-hover:text-foreground transition-colors duration-500"
                  strokeWidth={1}
                />
                <span className="text-[10px] font-body tracking-wider text-foreground/20">
                  0{i + 1}
                </span>
              </div>

              <h3 className="mb-3 font-display text-xl font-semibold text-foreground transition-all duration-300 sm:text-2xl">
                {skill.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-foreground/30 sm:mb-8">
                {skill.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {skill.techs.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-body tracking-wider px-3 py-1 border border-foreground/8 text-foreground/30 group-hover:border-foreground/15 group-hover:text-foreground/50 transition-all duration-500"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
