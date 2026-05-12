import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Clock, Droplet, HeartHandshake, Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";

const contactCards = [
  {
    icon: Mail,
    title: "Email",
    primary: "info@bloodnet.al",
    secondary: "Partnerships, platform help, and media requests",
    color: "text-red-600 bg-red-100 dark:bg-red-950/40 dark:text-red-300",
  },
  {
    icon: Phone,
    title: "Phone",
    primary: "+355 4 234 5678",
    secondary: "Emergency coordination: +355 4 222 3333",
    color: "text-blue-600 bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300",
  },
  {
    icon: MapPin,
    title: "Coordination Office",
    primary: "Rruga e Kavajës, Nr. 42",
    secondary: "Tirana, Albania 1001",
    color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300",
  },
  {
    icon: Clock,
    title: "Hours",
    primary: "Mon–Fri: 08:00–18:00",
    secondary: "Emergency request routing operates 24/7",
    color: "text-amber-600 bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300",
  },
];

const supportTopics = ["Hospital onboarding", "Donor verification", "Emergency request help", "Blood inventory coordination"];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Message sent. BloodNet Albania will respond within 24 hours.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSending(false);
    }, 1000);
  };

  const inputClass = "w-full rounded-xl border border-border/80 bg-background/70 px-4 py-3 text-sm shadow-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-500/10 dark:bg-slate-950/35";

  return (
    <div className="min-h-screen page-gradient">
      <nav className="sticky top-0 z-50 polished-nav">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full btn-press focus-ring" aria-label="Back to home">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/">
              <div className="group flex cursor-pointer items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-500/20 transition-transform group-hover:scale-105">
                  <Droplet className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">BloodNet</span>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/faq">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex btn-press">FAQ</Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="container py-12 md:py-18">
        <section className="mx-auto max-w-6xl">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div className="space-y-5 fade-in">
              <div className="section-eyebrow">
                <HeartHandshake className="h-3.5 w-3.5" /> Contact BloodNet Albania
              </div>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                We are here to support every urgent blood request.
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Contact the BloodNet team for hospital onboarding, donor verification questions, emergency coordination, or technical assistance across Albania.
              </p>
            </div>
            <div className="glassmorphism p-6 slide-up">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-500/20">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold">For medical emergencies</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Submit urgent blood needs through the emergency request flow so matching can begin immediately. General messages are reviewed by the support team within one business day.
                  </p>
                  <Link href="/emergency-request">
                    <Button size="sm" className="mt-4 bg-red-600 hover:bg-red-700 btn-press">Create Emergency Request</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-5">
            <aside className="space-y-5 lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {contactCards.map((card, i) => (
                  <div key={card.title} className={`group glassmorphism p-5 hover-lift fade-in stagger-${Math.min(i + 1, 6)}`}>
                    <div className="flex gap-4">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${card.color}`}>
                        <card.icon className="h-5 w-5 icon-pop" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{card.title}</h3>
                        <p className="mt-1 text-sm font-medium">{card.primary}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{card.secondary}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glassmorphism-strong p-6">
                <h2 className="mb-3 text-lg font-bold">Support topics</h2>
                <div className="flex flex-wrap gap-2">
                  {supportTopics.map((topic) => (
                    <span key={topic} className="rounded-full border border-red-200/70 bg-red-50/80 px-3 py-1 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <section className="lg:col-span-3">
              <div className="glassmorphism-strong glass-shine p-6 md:p-8">
                <div className="relative">
                  <div className="mb-7">
                    <h2 className="text-2xl font-bold">Send a message</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Share your request and the right team member will follow up. For urgent medical needs, use the emergency request button above.
                    </p>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-semibold">Name</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={inputClass}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-semibold">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={inputClass}
                          placeholder="name@example.com"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold">Subject</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className={inputClass}
                        placeholder="How can BloodNet help?"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold">Message</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={6}
                        className={`${inputClass} resize-none`}
                        placeholder="Tell us more about your hospital, donor question, patient support need, or partnership request..."
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={sending}
                      className="w-full bg-red-600 py-6 text-white shadow-lg shadow-red-500/20 hover:bg-red-700 btn-press"
                    >
                      {sending ? "Sending..." : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
                    </Button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}
