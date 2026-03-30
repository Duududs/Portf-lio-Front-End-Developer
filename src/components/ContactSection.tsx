import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "@/components/ui/sonner";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Duududs",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maria-eduardadn",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/duuds.dev/",
  },
];

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? "";
const contactEndpoint = apiBaseUrl
  ? new URL("/api/contact", `${apiBaseUrl.replace(/\/$/, "")}/`).toString()
  : "/api/contact";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmitDisabled =
    isSubmitting ||
    !formData.name.trim() ||
    !formData.email.trim() ||
    !formData.message.trim();

  const handleFieldChange =
    (field: keyof ContactFormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(
          payload?.message || "Nao foi possivel enviar a mensagem agora.",
        );
      }

      toast.success("Mensagem enviada com sucesso!");
      setFormData(initialFormData);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Ocorreu um erro ao enviar sua mensagem.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-40 noise-overlay"
      ref={ref}
    >
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      <div className="pointer-events-none absolute bottom-10 right-0 hidden select-none font-display text-[8rem] font-bold italic leading-none text-foreground/[0.015] md:block lg:bottom-20 lg:-right-10 lg:text-[16rem]">
        TALK
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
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
              Contato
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
              Vamos <span className="italic text-foreground/50">conversar</span>
              ?
            </motion.h2>
          </div>
        </motion.div>

        <div className="grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-10 text-sm leading-[1.8] text-foreground/40 sm:mb-12 sm:text-base">
              Tem um projeto em mente? Adoraria ouvir suas ideias e discutir
              como posso ajudar a transformá-las em realidade digital.
            </p>

            <div className="mb-12 space-y-6 sm:mb-16 sm:space-y-8">
              {[
                { icon: Mail, label: "Email", value: "duududs.dn@gmail.com" },
                {
                  icon: MapPin,
                  label: "Localização",
                  value: "Poços de Caldas, Brasil",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="group flex items-start gap-4 sm:items-center sm:gap-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-foreground/10 transition-colors duration-500 group-hover:border-foreground/30 sm:h-12 sm:w-12">
                    <item.icon
                      size={16}
                      className="text-foreground/40"
                      strokeWidth={1}
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-body tracking-[0.2em] uppercase text-foreground/25 mb-1">
                      {item.label}
                    </p>
                    <p className="break-words font-body text-sm text-foreground/70 sm:text-base">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="w-12 h-12 flex items-center justify-center border border-foreground/10 text-foreground/30 hover:text-foreground hover:border-foreground/30 transition-all duration-500"
                >
                  <social.icon size={16} strokeWidth={1} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="space-y-6 sm:space-y-8"
          >
            {[
              {
                name: "name" as const,
                label: "Nome",
                type: "text",
                placeholder: "Seu nome",
              },
              {
                name: "email" as const,
                label: "Email",
                type: "email",
                placeholder: "Email",
              },
            ].map((field) => (
              <div key={field.name} className="group">
                <label
                  htmlFor={field.name}
                  className="mb-3 block text-[10px] font-body uppercase tracking-[0.2em] text-foreground/25 sm:tracking-[0.25em]"
                >
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleFieldChange(field.name)}
                  autoComplete={field.name === "name" ? "name" : "email"}
                  inputMode={field.name === "email" ? "email" : "text"}
                  className="w-full border-b border-foreground/10 bg-transparent pb-3 text-base font-body text-foreground placeholder:text-foreground/15 transition-colors duration-500 focus:border-foreground/40 focus:outline-none"
                  placeholder={field.placeholder}
                  required
                />
              </div>
            ))}

            <div className="group">
              <label
                htmlFor="message"
                className="mb-3 block text-[10px] font-body uppercase tracking-[0.2em] text-foreground/25 sm:tracking-[0.25em]"
              >
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleFieldChange("message")}
                rows={4}
                className="w-full resize-y border-b border-foreground/10 bg-transparent pb-3 text-base font-body text-foreground placeholder:text-foreground/15 transition-colors duration-500 focus:border-foreground/40 focus:outline-none"
                placeholder="Conte sobre seu projeto..."
                required
              />
            </div>

            <motion.button
              type="submit"
              whileHover={isSubmitDisabled ? undefined : { scale: 1.02 }}
              whileTap={isSubmitDisabled ? undefined : { scale: 0.98 }}
              disabled={isSubmitDisabled}
              aria-busy={isSubmitting}
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden bg-foreground px-6 py-4 font-body text-[10px] uppercase tracking-[0.24em] text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10 sm:text-[11px] sm:tracking-[0.3em]"
            >
              <span className="relative z-10 flex items-center gap-3">
                {isSubmitting ? "Enviando" : "Enviar"}
                <ArrowUpRight
                  size={14}
                  className="group-hover:rotate-45 transition-transform duration-300"
                />
              </span>
              <motion.div
                className="absolute inset-0 bg-chocolate-light"
                initial={{ x: "-100%" }}
                whileHover={isSubmitDisabled ? undefined : { x: 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
