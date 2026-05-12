import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Droplet, MapPin, Users, BarChart3, Bell, Heart, Activity, Shield, Clock, ChevronRight, Zap, Globe, Hospital } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation, Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useState, useRef } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current || target === 0) return;
    hasAnimated.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const statsQuery = trpc.public.getPlatformStats.useQuery();
  const emergenciesQuery = trpc.public.getActiveEmergencies.useQuery();

  const stats = statsQuery.data;
  const emergencies = emergenciesQuery.data || [];

  const navLinks = [
    { href: "/hospitals", label: "Hospitals" },
    { href: "/donors", label: "Donors" },
    { href: "/live-map", label: "Live Map" },
    { href: "/emergency-feed", label: "Emergencies" },
    { href: "/blood-statistics", label: "Statistics" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-border/50 shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">BloodNet</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <Button variant="ghost" size="sm" className="text-sm">{link.label}</Button>
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button size="sm" className="bg-red-600 hover:bg-red-700">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => window.location.href = getLoginUrl()}>Login</Button>
                <Button size="sm" className="bg-red-600 hover:bg-red-700" onClick={() => window.location.href = getLoginUrl()}>
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-16 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge variant="secondary" className="px-3 py-1 text-xs font-medium">
              <Activity className="h-3 w-3 mr-1" />
              {emergencies.length} Active Emergencies Right Now
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 bg-clip-text text-transparent">Save Lives</span>
              <br />
              <span className="text-foreground">in Real-Time</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Albania's emergency blood donation network. AI-powered matching connects donors with patients in seconds, when every moment counts.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200 dark:shadow-red-900/30" onClick={() => window.location.href = getLoginUrl()}>
                Become a Donor
                <Heart className="h-4 w-4 ml-2" />
              </Button>
              <Link href="/emergency-request">
                <Button size="lg" variant="outline" className="border-red-200 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950/30">
                  Request Blood
                  <Zap className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="/live-map">
                <Button size="lg" variant="outline">
                  Live Map
                  <Globe className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Live Emergency Preview Card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-red-200/30 to-blue-200/30 dark:from-red-900/20 dark:to-blue-900/20 rounded-3xl blur-2xl" />
            <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-border/50 shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Live Emergency Feed
                </h3>
                <Badge variant="destructive" className="text-xs">LIVE</Badge>
              </div>
              {emergencies.slice(0, 4).map((e, i) => (
                <div key={e.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50 transition-all hover:bg-muted">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    e.urgencyLevel === "critical" ? "bg-red-600 animate-pulse" :
                    e.urgencyLevel === "high" ? "bg-orange-500" :
                    "bg-amber-500"
                  }`}>
                    {e.bloodGroup}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{e.unitsNeeded} units needed</p>
                    <p className="text-xs text-muted-foreground">Hospital #{e.hospitalId} • {e.urgencyLevel}</p>
                  </div>
                  <Badge variant={e.urgencyLevel === "critical" ? "destructive" : "secondary"} className="text-xs shrink-0">
                    {e.urgencyLevel}
                  </Badge>
                </div>
              ))}
              {emergencies.length === 0 && (
                <div className="text-center py-6 text-muted-foreground text-sm">
                  <Shield className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  No active emergencies
                </div>
              )}
              <Link href="/emergency-feed">
                <Button variant="ghost" className="w-full text-red-600 text-sm">
                  View All Emergencies <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Section */}
      <section className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Donors", value: stats?.totalDonors || 0, icon: Users, color: "text-red-600" },
            { label: "Hospitals", value: stats?.totalHospitals || 0, icon: Hospital, color: "text-blue-600" },
            { label: "Lives Saved", value: stats?.totalDonations || 0, icon: Heart, color: "text-emerald-600" },
            { label: "Active Emergencies", value: stats?.totalEmergencies || 0, icon: Activity, color: "text-amber-600" },
          ].map((stat, i) => (
            <div key={i} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-border/50 p-6 text-center hover:shadow-lg transition-all">
              <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
              <p className="text-3xl md:text-4xl font-bold mb-1">
                <AnimatedCounter target={stat.value} />
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform connects donors, hospitals, and patients through an intelligent matching system
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Droplet, title: "Register & Profile", description: "Complete your health profile with blood type, medical history, and location. A doctor reviews your eligibility.", color: "from-red-500 to-red-600" },
            { icon: MapPin, title: "Smart Matching", description: "Our AI matches donors with patients based on blood compatibility, proximity, availability, and urgency.", color: "from-blue-500 to-blue-600" },
            { icon: Bell, title: "Instant Response", description: "Receive real-time notifications for emergencies. Respond with one tap and save lives in your community.", color: "from-emerald-500 to-emerald-600" },
            { icon: Globe, title: "Interactive Map", description: "View all hospitals, donors, and emergencies on a live Google Map with real-time status updates.", color: "from-purple-500 to-purple-600" },
            { icon: BarChart3, title: "Analytics & Insights", description: "Track blood supply levels, donation trends, and emergency response metrics across Albania.", color: "from-amber-500 to-amber-600" },
            { icon: Shield, title: "Doctor Verification", description: "Every donor is medically reviewed by hospital doctors before being approved for donations.", color: "from-cyan-500 to-cyan-600" },
          ].map((feature, i) => (
            <div key={i} className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-border/50 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="container py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { href: "/hospitals", label: "Hospital Directory", desc: "Find hospitals near you", icon: Hospital },
            { href: "/donors", label: "Donor Search", desc: "Search available donors", icon: Users },
            { href: "/blood-tracker", label: "Blood Availability", desc: "Check blood stock levels", icon: Droplet },
            { href: "/campaigns", label: "Campaigns", desc: "Join donation drives", icon: Heart },
          ].map((link, i) => (
            <Link key={i} href={link.href}>
              <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-border/50 p-5 hover:shadow-lg transition-all cursor-pointer group">
                <link.icon className="h-6 w-6 text-red-500 mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-sm mb-1">{link.label}</h3>
                <p className="text-xs text-muted-foreground">{link.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-red-800 p-12 md:p-16 text-center text-white">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Every Drop Counts</h2>
            <p className="text-lg text-red-100 mb-8 max-w-2xl mx-auto">
              Join Albania's largest blood donation network. Register today and help save lives in your community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-red-700 hover:bg-red-50 shadow-lg" onClick={() => window.location.href = getLoginUrl()}>
                Register as Donor
              </Button>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="container py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                  <Droplet className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold">BloodNet</span>
              </div>
              <p className="text-sm text-muted-foreground">Albania's emergency blood donation network. Connecting donors with patients in real-time.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/hospitals" className="hover:text-foreground transition-colors">Hospitals</Link></li>
                <li><Link href="/donors" className="hover:text-foreground transition-colors">Donors</Link></li>
                <li><Link href="/live-map" className="hover:text-foreground transition-colors">Live Map</Link></li>
                <li><Link href="/blood-statistics" className="hover:text-foreground transition-colors">Statistics</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
                <li><Link href="/campaigns" className="hover:text-foreground transition-colors">Campaigns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Emergency</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/emergency-request" className="hover:text-foreground transition-colors">Request Blood</Link></li>
                <li><Link href="/emergency-feed" className="hover:text-foreground transition-colors">Emergency Feed</Link></li>
                <li><Link href="/blood-tracker" className="hover:text-foreground transition-colors">Blood Availability</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; 2026 BloodNet Albania. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
