import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { AlertCircle, Droplet, MapPin, Clock, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";

export default function EmergencyFeed() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [emergencies, setEmergencies] = useState<any[]>([]);
  const [stats, setStats] = useState({ active: 0, responded: 0, lives: 0 });

  useEffect(() => {
    // Simulate real-time emergency feed
    const mockEmergencies = [
      {
        id: 1,
        bloodGroup: "O+",
        units: 3,
        hospital: "City General Hospital",
        urgency: "critical",
        time: "2 minutes ago",
        distance: "2.5 km",
        status: "Donor matched",
      },
      {
        id: 2,
        bloodGroup: "A-",
        units: 2,
        hospital: "Medical Center",
        urgency: "high",
        time: "5 minutes ago",
        distance: "3.2 km",
        status: "Waiting for donors",
      },
      {
        id: 3,
        bloodGroup: "B+",
        units: 4,
        hospital: "Emergency Care Hospital",
        urgency: "high",
        time: "8 minutes ago",
        distance: "1.8 km",
        status: "2 donors en route",
      },
    ];

    setEmergencies(mockEmergencies);
    setStats({ active: 3, responded: 12, lives: 45 });

    // Simulate real-time updates
    const interval = setInterval(() => {
      setStats(prev => ({
        active: prev.active,
        responded: prev.responded + Math.floor(Math.random() * 2),
        lives: prev.lives + Math.floor(Math.random() * 3),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Button onClick={() => navigate("/")}>Go to Home</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="container py-12">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-8">
          ← Back to Home
        </Button>
        <h1 className="text-5xl font-bold mb-4 flex items-center gap-3">
          <AlertCircle className="w-12 h-12 text-red-600 pulse-animation" />
          Live Emergency Feed
        </h1>
        <p className="text-xl text-muted-foreground">
          Real-time blood donation emergency requests
        </p>
      </div>

      {/* Stats Section */}
      <section className="container py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="glassmorphism p-6 rounded-xl text-center">
            <p className="text-4xl font-bold text-red-600 mb-2 pulse-animation">
              {stats.active}
            </p>
            <p className="text-muted-foreground">Active Emergencies</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">
              {stats.responded}
            </p>
            <p className="text-muted-foreground">Responded Today</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <p className="text-4xl font-bold text-green-600">{stats.lives}</p>
            </div>
            <p className="text-muted-foreground">Lives Saved This Month</p>
          </div>
        </div>
      </section>

      {/* Emergency Ticker */}
      <section className="container py-8">
        <h2 className="text-2xl font-bold mb-6">Current Emergencies</h2>
        <div className="space-y-4">
          {emergencies.map((emergency) => (
            <div 
              key={emergency.id}
              className="glassmorphism p-6 rounded-xl border-l-4 border-red-600 hover:shadow-lg transition-all"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl ${
                      emergency.urgency === 'critical' ? 'bg-red-600 pulse-animation' : 'bg-orange-600'
                    }`}>
                      {emergency.bloodGroup}
                    </div>
                    <div>
                      <p className="text-lg font-semibold">{emergency.units} units needed</p>
                      <p className="text-sm text-muted-foreground">{emergency.hospital}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>{emergency.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>{emergency.distance}</span>
                  </div>
                  <div className="pt-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      emergency.status.includes('matched') ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
                    }`}>
                      {emergency.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-12">
        <div className="glassmorphism p-12 rounded-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Help?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Enable notifications to get alerts when donors are needed near you
          </p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-red-600 to-red-700"
            onClick={() => navigate("/dashboard")}
          >
            Go to Dashboard
          </Button>
        </div>
      </section>
    </div>
  );
}
