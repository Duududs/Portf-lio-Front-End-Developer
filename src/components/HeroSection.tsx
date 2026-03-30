import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const marqueeText =
  "DESIGN • INTERFACES • EXPERIÊNCIA • INTERATIVIDADE • USABILIDADE • CÓDIGO •  ";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
      </motion.div>

      <motion.div
        className="absolute right-[-3rem] top-24 hidden h-40 w-40 rounded-full border border-foreground/5 sm:block md:right-10 md:h-56 md:w-56 lg:right-20 lg:h-[300px] lg:w-[300px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-32 left-[-2rem] hidden h-28 w-28 rounded-full border border-foreground/5 sm:block md:left-6 md:h-40 md:w-40 lg:bottom-40 lg:left-10 lg:h-[200px] lg:w-[200px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-foreground/20"
          style={{
            left: `${8 + ((i * 7.5) % 85)}%`,
            top: `${15 + ((i * 13) % 70)}%`,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-10, 10, -10],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: 5 + i * 0.7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-5xl">
          <motion.div
            className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.div
              className="h-px bg-foreground/40"
              initial={{ width: 0 }}
              animate={{ width: 50 }}
              transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="text-[10px] font-body uppercase tracking-[0.28em] text-foreground/50 sm:text-[11px] sm:tracking-[0.4em]">
              Desenvolvedora Front-End
            </span>
          </motion.div>

          <div className="mb-1 overflow-hidden pt-1 pb-3 sm:mb-2 sm:pb-4">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-5xl md:text-7xl lg:text-[9rem]"
            >
              Criando
            </motion.h1>
          </div>
          <div className="mb-1 overflow-hidden pt-1 pb-3 sm:mb-2 sm:pb-4">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-4xl font-bold italic leading-[1.02] tracking-tight text-foreground/80 sm:text-5xl md:text-7xl lg:text-[9rem]"
            >
              Experiências
            </motion.h1>
          </div>
          <div className="mb-8 overflow-hidden pt-1 pb-3 sm:mb-10 sm:pb-4">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-foreground/40 sm:text-5xl md:text-7xl lg:text-[9rem]"
            >
              Digitais.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mb-10 max-w-md text-sm leading-relaxed text-foreground/40 sm:mb-12 sm:text-base md:max-w-lg md:text-lg"
          >
            Transformo ideias em interfaces modernas e interativas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden rounded-none bg-foreground px-6 py-4 text-center font-body text-[10px] uppercase tracking-[0.24em] text-accent-foreground sm:px-10 sm:text-[11px] sm:tracking-[0.3em]"
            >
              <span className="relative z-10">Ver Projetos</span>
              <motion.div
                className="absolute inset-0 bg-chocolate-light"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-none border border-foreground/20 px-6 py-4 text-center font-body text-[10px] uppercase tracking-[0.24em] text-foreground/60 transition-all duration-500 hover:border-foreground/50 hover:text-foreground sm:px-10 sm:text-[11px] sm:tracking-[0.3em]"
            >
              Fale Comigo
            </motion.a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-16 left-0 right-0 overflow-hidden opacity-[0.05] sm:bottom-20 sm:opacity-[0.07]">
        <div className="animate-marquee whitespace-nowrap">
          <span className="font-display text-[3.5rem] font-bold italic sm:text-[5rem] lg:text-[8rem]">
            {marqueeText.repeat(4)}
          </span>
        </div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[9px] font-body tracking-[0.3em] uppercase text-foreground/30">
          Scroll
        </span>
        <ArrowDown className="text-foreground/30" size={16} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
