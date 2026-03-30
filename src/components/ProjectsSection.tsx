import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";

const projectGifVersion = "20260326";

const projects = [
  {
    title: "Photographer Portfolio",
    category: "WEB EXPERIENCE",
    year: "2026",
    description:
      "Site de agendamento para fotógrafa com foco em experiência do usuário, navegação fluida e apresentação visual do portfólio.",
    image: `/project1.gif?v=${projectGifVersion}`,
    imageClassName: "object-cover object-center",
    href: "https://photographer-portfolio-website-phi.vercel.app",
    techs: ["React", "TypeScript", "vite", "Tailwind"],
  },
  {
    title: "Conta Certa",
    category: "Web App",
    year: "2026",
    description:
      "Aplicação para controle financeiro com foco em organização, visualização de dados e experiência do usuário.",
    image: `/project2.gif?v=${projectGifVersion}`,
    href: "https://conta-certa-kohl.vercel.app",
    techs: ["React", "TypeScript", "vite", "Tailwind", "JavaScript"],
  },
  {
    title: "Pizzaria do Chefe",
    category: "E-COMMERCE",
    year: "2026",
    description:
      "Cardápio interativo com seleção dinâmica de pedidos e fluxo de compra integrado.",
    image: `/project3.gif?v=${projectGifVersion}`,
    href: "https://pizzaria-do-chefe.vercel.app",
    techs: ["React", "TypeScript", "Vite", "Tailwind"],
  },
  {
    title: "Quest task",
    category: "WEB APP",
    year: "2026",
    description:
      "É um site de lista de tarefas gamificado, onde cada tarefa concluída avança sua jornada.",
    image: `/project4.gif?v=${projectGifVersion}`,
    href: "https://quest-task.vercel.app",
    techs: ["React", "UI Design", "Tailwind"],
  },
  {
    title: "Super TTT — Tic-Tac-Toe",
    category: "INTERACTIVE GAME",
    year: "2026",
    description:
      "Um mini game web que mistura nostalgia, pixel art e lógica clássica ",
    image: `/project5.gif?v=${projectGifVersion}`,
    href: "https://super-ttt.vercel.app",
    techs: ["React", "TypeScript", "Vite", "Tailwind"],
  },
  {
    title: "Be True Studio ",
    category: "WEB EXPERIENCE",
    year: "2026",
    description:
      "Site institucional desenvolvido com foco em identidade visual, navegação fluida e experiência do usuário.",
    image: `/project6.gif?v=${projectGifVersion}`,
    href: "https://be-true-studio.vercel.app",
    techs: ["React", "Vite", "Tailwind", "JavaScript"],
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const cardContent = (
    <>
      <motion.div
        className="relative overflow-hidden aspect-[16/10] mb-8"
        whileHover={{ scale: 0.98 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="absolute inset-0 bg-background z-10"
          initial={{ scaleX: 1 }}
          animate={isInView ? { scaleX: 0 } : {}}
          transition={{
            duration: 1,
            delay: 0.3 + index * 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: "right" }}
        />
        <motion.img
          src={project.image}
          alt={project.title}
          className={`h-full w-full object-cover transition-all duration-1000 group-hover:scale-105 lg:grayscale lg:group-hover:grayscale-0 ${project.imageClassName ?? "object-cover"}`}
          loading="lazy"
          width={1200}
          height={800}
        />
        <div className="absolute inset-0 bg-background/30 group-hover:bg-transparent transition-colors duration-700" />

        <motion.div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 45 }}
            className="w-16 h-16 rounded-full border border-foreground/50 flex items-center justify-center bg-background/50 backdrop-blur-sm"
          >
            <ArrowUpRight className="text-foreground" size={20} />
          </motion.div>
        </motion.div>
      </motion.div>

      <div>
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-body tracking-[0.3em] uppercase text-foreground/30">
              {project.category}
            </span>
            <span className="w-1 h-1 rounded-full bg-foreground/20" />
            <span className="text-[10px] font-body tracking-wider text-foreground/20">
              {project.year}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {project.techs.map((tech) => (
              <span
                key={tech}
                className="text-[9px] font-body tracking-wider px-2 py-1 border border-foreground/8 text-foreground/25"
              >
                {tech}
              </span>
            ))}
          </div>
          <h3 className="font-display text-3xl font-bold text-foreground transition-all duration-300">
            {project.title}
          </h3>
        </div>
      </div>
    </>
  );

  if (project.href) {
    return (
      <motion.a
        ref={ref}
        href={project.href}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 80 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.8,
          delay: index * 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative block"
      >
        {cardContent}
      </motion.a>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative block"
    >
      {cardContent}
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-28 lg:py-40" ref={ref}>
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      <motion.div
        className="pointer-events-none absolute -left-10 top-24 hidden select-none font-display text-[9rem] font-bold italic leading-none text-foreground/[0.015] md:block lg:-left-40 lg:top-40 lg:text-[22rem]"
        style={{ y: bgY }}
      >
        WORK
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between lg:mb-20"
        >
          <div>
            <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
              <motion.div
                className="h-px bg-foreground/30"
                initial={{ width: 0 }}
                animate={isInView ? { width: 60 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              />
              <span className="text-[10px] font-body uppercase tracking-[0.24em] text-foreground/40 sm:text-[11px] sm:tracking-[0.3em]">
                Portfólio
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
                Projetos{" "}
                <span className="italic text-foreground/50">selecionados</span>
              </motion.h2>
            </div>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="hidden font-display text-6xl font-bold text-foreground/[0.05] md:block lg:text-8xl"
          >
            06
          </motion.span>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
