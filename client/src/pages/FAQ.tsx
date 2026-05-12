import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, ChevronDown, Droplet, HeartPulse, HelpCircle, Hospital, ShieldCheck, UserRoundCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState } from "react";

const faqs = [
  {
    category: "General",
    icon: HelpCircle,
    questions: [
      {
        q: "What is BloodNet?",
        a: "BloodNet is Albania's AI-powered emergency blood donation network. It connects patients, verified donors, and hospitals in real time so urgent blood requests can reach compatible donors faster.",
      },
      {
        q: "How does BloodNet work?",
        a: "Donors register, complete a health profile, and wait for hospital review. When a patient or hospital submits a request, BloodNet ranks compatible donors by blood group, proximity, availability, and urgency, then sends real-time alerts.",
      },
      {
        q: "Is BloodNet free to use?",
        a: "Yes. BloodNet is designed as a life-saving coordination platform for donors, patients, and partner hospitals. The priority is rapid access to safe blood, not charging people during emergencies.",
      },
    ],
  },
  {
    category: "For Donors",
    icon: UserRoundCheck,
    questions: [
      {
        q: "Who can donate blood in Albania through BloodNet?",
        a: "Most healthy adults aged 18–65 who weigh at least 50 kg may be eligible, but final eligibility depends on medical review. Recent surgery, pregnancy, certain medications, illness, or recent donation may temporarily prevent donation.",
      },
      {
        q: "How often can I donate?",
        a: "Whole blood donation usually requires a waiting period of about eight weeks. BloodNet tracks eligibility windows and helps avoid sending alerts to donors who are not currently available or medically eligible.",
      },
      {
        q: "What happens after I register?",
        a: "You complete your profile with blood group, location, availability, and health details. A qualified hospital reviewer can approve, reject, or request more information. Approved donors are then included in emergency matching.",
      },
      {
        q: "How will I be notified of emergencies?",
        a: "You receive in-app notifications for matching requests near you. The alert includes the blood type, urgency level, hospital, and next steps so you can respond quickly and safely.",
      },
    ],
  },
  {
    category: "For Patients",
    icon: HeartPulse,
    questions: [
      {
        q: "How do I request blood?",
        a: "Use the emergency request page to enter the blood group, number of units, urgency level, hospital location, and clinical context. BloodNet then starts matching compatible verified donors immediately.",
      },
      {
        q: "How quickly will donors respond?",
        a: "Response time depends on location, donor availability, and urgency. Critical requests are prioritised and can be sent to multiple compatible donors at once to increase the chance of rapid response.",
      },
      {
        q: "Can I track the request status?",
        a: "Yes. Patient and hospital dashboards show key status updates such as request creation, matched donors, responses, and coordination progress.",
      },
    ],
  },
  {
    category: "For Hospitals",
    icon: Hospital,
    questions: [
      {
        q: "How do hospitals join BloodNet?",
        a: "Hospitals can register and complete the verification process. Once approved, authorised staff receive access to tools for donor review, emergency request management, and inventory visibility.",
      },
      {
        q: "Can hospitals manage blood inventory?",
        a: "Yes. Hospital dashboards can track stock by blood type, flag low supply, and provide visibility into urgent needs so teams can coordinate before shortages become critical.",
      },
      {
        q: "How does donor verification work?",
        a: "Hospital reviewers inspect donor health profiles and determine whether a donor is eligible. Only medically reviewed donors should be included in emergency matching workflows.",
      },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set(["General-0"]));

  const toggleItem = (key: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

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

      <main className="container py-12 md:py-18">
        <section className="mx-auto max-w-5xl">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-5 fade-in">
              <div className="section-eyebrow">
                <HelpCircle className="h-3.5 w-3.5" /> Frequently asked questions
              </div>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Answers about blood donation, matching, and hospital coordination.</h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Learn how BloodNet supports donors, patients, and hospitals across Albania through verified profiles, real-time matching, and emergency-first workflows.
              </p>
            </div>
            <div className="glassmorphism hidden max-w-xs p-5 md:block slide-up">
              <ShieldCheck className="mb-3 h-8 w-8 text-red-600 dark:text-red-400" />
              <p className="font-semibold">Built around trust</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Donor participation is connected to hospital review and safe emergency coordination.</p>
            </div>
          </div>

          <div className="space-y-7">
            {faqs.map((section, sectionIndex) => (
              <section key={section.category} className={`glassmorphism-strong p-5 md:p-6 fade-in stagger-${Math.min(sectionIndex + 1, 6)}`}>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300">
                    <section.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{section.category}</h2>
                    <p className="text-xs text-muted-foreground">{section.questions.length} common questions</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {section.questions.map((item, i) => {
                    const key = `${section.category}-${i}`;
                    const isOpen = openItems.has(key);
                    return (
                      <div key={key} className="overflow-hidden rounded-2xl border border-border/60 bg-background/45 transition-all hover:border-red-300/70 dark:hover:border-red-800/70">
                        <button
                          onClick={() => toggleItem(key)}
                          className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-muted/45 focus-ring"
                          aria-expanded={isOpen}
                        >
                          <span className="font-semibold leading-snug">{item.q}</span>
                          <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180 text-red-600 dark:text-red-400" : ""}`} />
                        </button>
                        <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                          <div className="overflow-hidden">
                            <div className="border-t border-border/50 px-4 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
                              {item.a}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[2rem] bg-gradient-to-r from-red-600 via-red-700 to-blue-700 p-8 text-center text-white shadow-2xl shadow-red-900/20 md:p-12">
            <h3 className="mb-3 text-2xl font-bold">Still have questions?</h3>
            <p className="mx-auto mb-6 max-w-2xl text-red-50/90">
              Our team can help with hospital onboarding, donor eligibility questions, emergency request support, and platform guidance.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact">
                <Button className="bg-white text-red-700 hover:bg-red-50 btn-press">Contact Us</Button>
              </Link>
              <Link href="/emergency-request">
                <Button variant="outline" className="border-white/60 bg-white/10 text-white hover:bg-white/20 btn-press">Request Blood</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
