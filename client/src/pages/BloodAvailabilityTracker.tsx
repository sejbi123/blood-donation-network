import { Button } from "@/components/ui/button";
import { AlertCircle, TrendingDown, TrendingUp, Droplet } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

interface BloodTypeStatus {
  type: string;
  available: number;
  reserved: number;
  needed: number;
  status: "critical" | "low" | "adequate" | "abundant";
  trend: "up" | "down" | "stable";
  lastUpdated: string;
}

export default function BloodAvailabilityTracker() {
  const [, navigate] = useLocation();
  const [selectedHospital, setSelectedHospital] = useState("all");

  const hospitals = ["All Hospitals", "City General", "Emergency Medical Center", "St. Mary's Hospital"];

  const bloodAvailability: BloodTypeStatus[] = [
    {
      type: "O+",
      available: 450,
      reserved: 50,
      needed: 100,
      status: "adequate",
      trend: "up",
      lastUpdated: "5 min ago",
    },
    {
      type: "O-",
      available: 50,
      reserved: 15,
      needed: 80,
      status: "critical",
      trend: "down",
      lastUpdated: "2 min ago",
    },
    {
      type: "A+",
      available: 380,
      reserved: 40,
      needed: 90,
      status: "adequate",
      trend: "stable",
      lastUpdated: "8 min ago",
    },
    {
      type: "A-",
      available: 25,
      reserved: 5,
      needed: 40,
      status: "low",
      trend: "down",
      lastUpdated: "10 min ago",
    },
    {
      type: "B+",
      available: 250,
      reserved: 30,
      needed: 60,
      status: "adequate",
      trend: "up",
      lastUpdated: "3 min ago",
    },
    {
      type: "B-",
      available: 12,
      reserved: 2,
      needed: 25,
      status: "critical",
      trend: "down",
      lastUpdated: "1 min ago",
    },
    {
      type: "AB+",
      available: 95,
      reserved: 10,
      needed: 20,
      status: "adequate",
      trend: "stable",
      lastUpdated: "6 min ago",
    },
    {
      type: "AB-",
      available: 8,
      reserved: 1,
      needed: 15,
      status: "critical",
      trend: "down",
      lastUpdated: "4 min ago",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical":
        return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100";
      case "low":
        return "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-100";
      case "adequate":
        return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100";
      case "abundant":
        return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100";
      default:
        return "";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <div className="w-4 h-4 text-gray-600">—</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Droplet className="w-6 h-6 text-red-600" />
            <h1 className="text-2xl font-bold">Blood Availability Tracker</h1>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")} size="sm">
            ← Back
          </Button>
        </div>
      </div>

      <div className="container py-12">
        {/* Hospital Filter */}
        <div className="glassmorphism p-6 rounded-xl mb-8">
          <p className="text-sm font-medium mb-4">Filter by Hospital:</p>
          <div className="flex gap-2 flex-wrap">
            {hospitals.map(hospital => (
              <Button
                key={hospital}
                variant={selectedHospital === hospital ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedHospital(hospital)}
              >
                {hospital}
              </Button>
            ))}
          </div>
        </div>

        {/* Critical Alert */}
        <div className="glassmorphism p-6 rounded-xl mb-8 border-l-4 border-red-600 bg-red-50 dark:bg-red-900/20">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <div>
              <p className="font-bold text-red-800 dark:text-red-100">Critical Blood Types Alert</p>
              <p className="text-sm text-red-700 dark:text-red-200">O-, A-, B-, and AB- blood types are critically low. Urgent donor recruitment needed.</p>
            </div>
          </div>
        </div>

        {/* Blood Type Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {bloodAvailability.map(blood => (
            <div key={blood.type} className="glassmorphism p-6 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-3xl font-bold mb-1">{blood.type}</p>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(blood.status)}`}>
                    {blood.status.toUpperCase()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getTrendIcon(blood.trend)}
                  <span className="text-xs text-muted-foreground">{blood.lastUpdated}</span>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-4">
                {/* Available */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Available</span>
                    <span className="text-sm font-bold text-green-600">{blood.available} units</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min((blood.available / 500) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Reserved */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Reserved</span>
                    <span className="text-sm font-bold text-orange-600">{blood.reserved} units</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-orange-600 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min((blood.reserved / 100) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Needed */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Needed</span>
                    <span className="text-sm font-bold text-red-600">{blood.needed} units</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min((blood.needed / 200) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 pt-4 border-t border-white/20 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Surplus/Deficit</p>
                  <p className={`font-bold ${blood.available - blood.needed > 0 ? "text-green-600" : "text-red-600"}`}>
                    {blood.available - blood.needed > 0 ? "+" : ""}{blood.available - blood.needed}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Utilization</p>
                  <p className="font-bold">{Math.round(((blood.reserved / blood.available) * 100) || 0)}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Days Supply</p>
                  <p className="font-bold">{Math.ceil(blood.available / (blood.needed / 7))}</p>
                </div>
              </div>

              {/* Action Button */}
              {blood.status === "critical" && (
                <Button className="w-full mt-4 bg-red-600 hover:bg-red-700">
                  Request Emergency Donors
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Historical Trend */}
        <div className="glassmorphism p-8 rounded-xl mt-8">
          <h3 className="text-xl font-bold mb-6">24-Hour Availability Trend</h3>
          <div className="space-y-4">
            {bloodAvailability.slice(0, 4).map(blood => (
              <div key={blood.type} className="flex items-center gap-4">
                <span className="w-12 font-bold">{blood.type}</span>
                <div className="flex-1 h-8 bg-gradient-to-r from-red-200 via-yellow-200 to-green-200 dark:from-red-900 dark:via-yellow-900 dark:to-green-900 rounded-lg"></div>
                <span className="text-sm text-muted-foreground w-16 text-right">{blood.available} units</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
