import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Duududs" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/maria-eduardadn" },
  { label: "Instagram", href: "https://www.instagram.com/duuds.dev/" },
];

const Footer = () => (
  <footer className="border-t border-foreground/5 py-10 sm:py-12">
    <div className="container mx-auto flex flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-12">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="font-display text-lg font-bold italic text-foreground/60 sm:text-xl"
      >
        me.
      </motion.p>
      <p className="flex items-center gap-2 text-[10px] font-body uppercase tracking-[0.15em] text-foreground/20 sm:tracking-[0.2em]">
        Feito com <Heart size={10} className="text-foreground/40" /> &copy;{" "}
        {new Date().getFullYear()}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:justify-end lg:gap-8">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-body uppercase tracking-[0.15em] text-foreground/20 transition-colors duration-500 hover:text-foreground/60 sm:tracking-[0.2em]"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
