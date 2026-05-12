import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowLeft,
  BadgeCheck,
  Droplet,
  Globe,
  Heart,
  Hospital,
  MapPin,
  Shield,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const stats = [
  { value: "42+", label: "Partner Hospitals", detail: "Connected across Albania" },
  { value: "200+", label: "Verified Donors", detail: "Ready for emergency alerts" },
  { value: "8", label: "Blood Groups", detail: "A+, A-, B+, B-, AB+, AB-, O+, O-" },
  { value: "24/7", label: "Emergency Matching", detail: "Always-on response network" },
];

const values = [
  { icon: Heart, title: "Compassion", desc: "Every interaction is designed around the patient, donor, and family facing a critical moment.", color: "from-red-500 to-red-700" },
  { icon: Zap, title: "Speed", desc: "Urgent requests are prioritised instantly so compatible donors can be reached within minutes.", color: "from-amber-500 to-orange-600" },
  { icon: Shield, title: "Trust", desc: "Hospitals and doctors review donor eligibility before donors are included in emergency matching.", color: "from-blue-500 to-blue-700" },
  { icon: Globe, title: "Coverage", desc: "The network is built for Tirana, Durrës, Shkodër, Vlorë, Korçë, and communities across Albania.", color: "from-cyan-500 to-blue-600" },
];

const process = [
  { step: "01", title: "Register", desc: "Donors create a secure profile with blood type, location, and health information." },
  { step: "02", title: "Verify", desc: "Partner hospitals review eligibility and confirm whether a donor can safely participate." },
  { step: "03", title: "Match", desc: "BloodNet ranks compatible donors by blood type, distance, availability, and urgency." },
  { step: "04", title: "Respond", desc: "Approved donors receive emergency alerts and coordinate with the hospital in real time." },
];

export default function About() {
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
            <Link href="/contact">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex btn-press">Contact</Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main>
        <section className="container py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-7 fade-in">
              <div className="section-eyebrow">
                <BadgeCheck className="h-3.5 w-3.5" /> Albania-wide blood coordination
              </div>
              <div className="space-y-5">
                <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                  Saving lives across <span className="gradient-text">Albania</span> with real-time donor matching.
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                  BloodNet connects verified donors, patients, and hospitals through an AI-assisted emergency network built for the moments when compatible blood cannot wait.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/emergency-request">
                  <Button size="lg" className="bg-red-600 text-white shadow-lg shadow-red-500/20 hover:bg-red-700 btn-press">
                    Request Blood
                    <Heart className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/live-map">
                  <Button size="lg" variant="outline" className="border-red-200 bg-white/50 hover:bg-red-50 dark:border-red-900/60 dark:bg-slate-950/20 dark:hover:bg-red-950/30 btn-press">
                    View Live Map
                    <MapPin className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative slide-up">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-red-300/30 via-blue-300/20 to-emerald-300/20 blur-3xl dark:from-red-900/25 dark:via-blue-900/20" />
              <div className="relative glassmorphism-strong glass-shine p-8 md:p-10">
                <div className="relative space-y-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-red-500 to-red-700 shadow-xl shadow-red-500/25">
                    <Heart className="h-10 w-10 text-white pulse-animation rounded-full" />
                  </div>
                  <div>
                    <p className="mb-2 text-3xl font-bold">Every second counts</p>
                    <p className="leading-relaxed text-muted-foreground">
                      In emergencies, BloodNet helps hospitals find compatible donors faster by combining medical verification, proximity data, and real-time request routing.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
                      <Hospital className="mb-2 h-5 w-5 text-blue-600" />
                      <p className="text-sm font-semibold">Hospital-led</p>
                      <p className="text-xs text-muted-foreground">Designed around clinical workflows.</p>
                    </div>
                    <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
                      <Target className="mb-2 h-5 w-5 text-red-600" />
                      <p className="text-sm font-semibold">Priority matching</p>
                      <p className="text-xs text-muted-foreground">Urgency, distance, and compatibility.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container py-8 md:py-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`glassmorphism p-6 text-center hover-lift fade-in stagger-${Math.min(i + 1, 6)}`}>
                <p className="text-4xl font-bold text-red-600 dark:text-red-400">{stat.value}</p>
                <p className="mt-2 font-semibold">{stat.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container py-16 md:py-20">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="section-eyebrow mb-4">Mission</div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">A safer blood supply network for Albanian communities</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our mission is to reduce preventable delays by helping hospitals coordinate emergency blood needs with medically reviewed donors in a secure, transparent, and fast platform.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <div key={value.title} className={`group glassmorphism p-6 hover-lift interactive-card fade-in stagger-${Math.min(i + 1, 6)}`}>
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${value.color} shadow-lg shadow-slate-900/10`}>
                  <value.icon className="h-6 w-6 text-white icon-pop" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container py-16 md:py-20">
          <div className="glassmorphism-strong p-6 md:p-10">
            <div className="mb-10 grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-end">
              <div>
                <div className="section-eyebrow mb-4">How it works</div>
                <h2 className="text-3xl font-bold md:text-4xl">From registration to life-saving response</h2>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                BloodNet keeps the process simple while maintaining the medical safeguards needed for safe donation coordination.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-4">
              {process.map((item) => (
                <div key={item.step} className="rounded-2xl border border-border/60 bg-background/45 p-5 transition-all hover:border-red-300/70 hover:bg-background/70 dark:hover:border-red-800/70">
                  <div className="mb-4 inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">{item.step}</div>
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-red-600 via-red-700 to-blue-700 p-10 text-center text-white shadow-2xl shadow-red-900/20 md:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.28),transparent_28rem)]" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Join Albania’s life-saving network</h2>
              <p className="mb-8 text-red-50/90">
                Whether you are a donor, patient, or healthcare team, BloodNet helps coordinate urgent blood needs with clarity and speed.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/emergency-request">
                  <Button size="lg" className="bg-white text-red-700 hover:bg-red-50 btn-press">Request Blood</Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-white/60 bg-white/10 text-white hover:bg-white/20 btn-press">Contact Us</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; 2026 BloodNet Albania. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
