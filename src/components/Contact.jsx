import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolioData";
import { useToast } from "@/components/ui/use-toast";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

const INITIAL_FORM = { name: "", email: "", message: "" };

export function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const { ref, isVisible } = useReveal({ threshold: 0.08 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      toast({
        title: "Email copied",
        description: `${personalInfo.email} copied to clipboard.`,
      });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast({
        title: "Unable to copy",
        description: `Please copy manually: ${personalInfo.email}`,
        variant: "destructive",
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.VITE_SERVICE_ID;
    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || import.meta.env.VITE_TEMPLATE_ID;
    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || import.meta.env.VITE_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      const msg =
        "Contact form service is not configured in this environment. Please reach out directly via email.";
      setStatus("error");
      setStatusMessage(msg);
      toast({
        title: "Email service unavailable",
        description: msg,
        variant: "destructive",
      });
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus("success");
      setStatusMessage("Thank you for reaching out. Your message has been sent.");
      setFormData(INITIAL_FORM);
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
    } catch {
      const msg =
        "Failed to send your message. Please try again or email me directly.";
      setStatus("error");
      setStatusMessage(msg);
      toast({
        title: "Sending failed",
        description: msg,
        variant: "destructive",
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#111113] border-t border-[#27272A]/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div
          ref={ref}
          className={cn(
            "reveal grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16",
            isVisible && "is-visible"
          )}
        >
          {/* Left Editorial Contact Block */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-xs tracking-[0.16em] text-[#60A5FA]">
                  07
                </span>
                <span className="h-px w-8 bg-[#27272A]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Get in Touch
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#F5F5F5] leading-[1.03]">
                Let&apos;s build something together.
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-lg">
                I&apos;m interested in opportunities involving AI/ML, cloud
                engineering, software development and intelligent systems.
              </p>
            </div>

            {/* Direct Email + Copy */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F5] text-[#0A0A0B] text-sm font-medium hover:bg-[#60A5FA] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {personalInfo.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-[#27272A] bg-[#18181B] text-sm font-medium text-[#E4E4E7] hover:border-[#60A5FA]/60 hover:text-[#60A5FA] transition-colors cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <p className="inline-flex items-center gap-2 text-sm text-[#A1A1AA]">
                <MapPin className="w-4 h-4 text-[#71717A]" aria-hidden="true" />
                {personalInfo.location}
              </p>
            </div>

            {/* Social Directory */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-3">
                Profiles
              </p>
              <ul className="divide-y divide-[#27272A] border-y border-[#27272A]">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group py-3.5 flex items-center justify-between gap-4 text-sm transition-colors"
                    >
                      <span className="font-medium text-[#F5F5F5] group-hover:text-[#60A5FA] transition-colors">
                        {link.name}
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-[#71717A] group-hover:text-[#D4D4D8] transition-colors truncate">
                        <span className="hidden sm:inline">{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-6 lg:pl-6 flex items-center">
            <div className="w-full rounded-2xl border border-[#27272A] bg-[#141417] p-6 sm:p-8 lg:p-10">
              <div className="mb-7">
                <h3 className="font-display text-2xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                  Send a message
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Have a role, collaboration or project in mind? Drop a note below.
                </p>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-[#0C0C0E] text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#60A5FA] transition-colors",
                      errors.name ? "border-red-500/70" : "border-[#27272A]"
                    )}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-[#0C0C0E] text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#60A5FA] transition-colors",
                      errors.email ? "border-red-500/70" : "border-[#27272A]"
                    )}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the opportunity or project..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-[#0C0C0E] text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#60A5FA] transition-colors resize-none",
                      errors.message ? "border-red-500/70" : "border-[#27272A]"
                    )}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
                  >
                    {statusMessage}
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
                  >
                    {statusMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F5F5F5] text-[#0A0A0B] text-sm font-medium hover:bg-[#60A5FA] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
