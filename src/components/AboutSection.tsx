import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImage from "@/assets/ME.jpeg";

const stats = [
  { number: "4+", label: "Anos na Tecnologia" },
  { number: "10+", label: "Projetos Desenvolvidos" },
  { number: "100%", label: "Foco em Front-End" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-40 noise-overlay"
      ref={ref}
    >
      <motion.div
        className="pointer-events-none absolute -left-8 top-16 hidden select-none font-display text-[8rem] font-bold italic leading-none text-foreground/[0.02] sm:block lg:-left-20 lg:top-20 lg:text-[20rem]"
        style={{ y: imageY }}
      >
        ABOUT
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
            animate={
              isInView ? { opacity: 1, clipPath: "inset(0% 0 0 0)" } : {}
            }
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <motion.div className="relative">
              <div className="relative mx-auto aspect-[3/4] max-w-[18rem] overflow-hidden bg-background sm:max-w-sm md:max-w-md">
                <img
                  src={profileImage}
                  alt="Desenvolvedora"
                  className="block w-full h-full scale-[1.01] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  loading="lazy"
                  width={800}
                  height={1000}
                />
                <div className="absolute inset-x-0 -bottom-1 top-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <motion.div
                className="absolute -left-3 -top-3 h-16 w-16 border-l border-t border-foreground/20 sm:-left-4 sm:-top-4 sm:h-24 sm:w-24"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
              <motion.div
                className="absolute -bottom-3 -right-3 h-16 w-16 border-b border-r border-foreground/20 sm:-bottom-4 sm:-right-4 sm:h-24 sm:w-24"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
              />
              <motion.div
                className="absolute -right-8 top-1/2 -translate-y-1/2 hidden lg:block"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.2 }}
              />
            </motion.div>
          </motion.div>

          <div className="lg:col-span-7 lg:pl-8">
            <motion.div
              className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="h-px bg-foreground/30"
                initial={{ width: 0 }}
                animate={isInView ? { width: 60 } : {}}
                transition={{
                  duration: 1,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <span className="text-[10px] font-body uppercase tracking-[0.24em] text-foreground/40 sm:text-[11px] sm:tracking-[0.3em]">
                Sobre Mim
              </span>
            </motion.div>

            <div className="mb-2 overflow-hidden sm:mb-3">
              <motion.h2
                initial={{ y: "100%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-3xl font-bold text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
              >
                Interfaces modernas
              </motion.h2>
            </div>
            <div className="mb-6 overflow-hidden sm:mb-8">
              <motion.h2
                initial={{ y: "100%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-3xl font-bold italic text-foreground/60 sm:text-4xl md:text-5xl lg:text-6xl"
              >
                e funcionais
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mb-5 text-sm leading-[1.8] text-foreground/40 sm:mb-6 sm:text-base"
            >
              Sou Maria Eduarda, ou pra quem preferir, Duda. Sou Desenvolvedora
              Front-End com cerca de um ano de experiência prática criando
              interfaces modernas, responsivas e focadas na experiência do
              usuário. Atuo em áreas relacionadas à tecnologia desde 2021, o que
              me proporcionou uma base sólida e uma visão mais ampla do
              desenvolvimento.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-10 text-sm leading-[1.8] text-foreground/40 sm:mb-12 sm:text-base lg:mb-16"
            >
              Desde então, venho criando projetos próprios, explorando design,
              interatividade e boas práticas de código. Tenho um perfil criativo
              e gosto de transformar ideias em interfaces que realmente
              funcionam, unindo estética e funcionalidade de forma equilibrada.
            </motion.p>

            <div className="grid grid-cols-1 gap-6 border-t border-foreground/10 pt-8 sm:grid-cols-3 sm:gap-8 sm:pt-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 + i * 0.15 }}
                >
                  <p className="mb-2 font-display text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
                    {stat.number}
                  </p>
                  <p className="text-[10px] font-body uppercase tracking-[0.18em] text-foreground/30 sm:tracking-[0.2em]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
