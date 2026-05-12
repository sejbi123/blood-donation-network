import { Button } from "@/components/ui/button";
import { Heart, Users, TrendingUp, Calendar, MapPin, Target } from "lucide-react";
import { useLocation } from "wouter";

interface Campaign {
  id: number;
  title: string;
  description: string;
  bloodType: string;
  goal: number;
  collected: number;
  startDate: string;
  endDate: string;
  location: string;
  urgency: "critical" | "high" | "normal";
  participants: number;
  image: string;
}

export default function DonationCampaigns() {
  const [, navigate] = useLocation();

  const campaigns: Campaign[] = [
    {
      id: 1,
      title: "Emergency O- Blood Drive",
      description: "Critical shortage of universal donor blood. We need your help to save lives!",
      bloodType: "O-",
      goal: 200,
      collected: 145,
      startDate: "May 12, 2026",
      endDate: "May 19, 2026",
      location: "City General Hospital",
      urgency: "critical",
      participants: 89,
      image: "🩸",
    },
    {
      id: 2,
      title: "Summer Blood Donation Campaign",
      description: "Annual summer campaign to build blood reserves for the upcoming season.",
      bloodType: "All Types",
      goal: 500,
      collected: 320,
      startDate: "May 15, 2026",
      endDate: "June 30, 2026",
      location: "Multiple Locations",
      urgency: "normal",
      participants: 156,
      image: "☀️",
    },
    {
      id: 3,
      title: "A+ Blood Type Drive",
      description: "Specific drive for A+ blood type donors. High demand in our hospitals.",
      bloodType: "A+",
      goal: 150,
      collected: 98,
      startDate: "May 18, 2026",
      endDate: "May 25, 2026",
      location: "Emergency Medical Center",
      urgency: "high",
      participants: 67,
      image: "❤️",
    },
    {
      id: 4,
      title: "Corporate Blood Drive",
      description: "Partnership with local companies for employee blood donation.",
      bloodType: "All Types",
      goal: 100,
      collected: 45,
      startDate: "May 20, 2026",
      endDate: "May 22, 2026",
      location: "Tech Hub Downtown",
      urgency: "normal",
      participants: 34,
      image: "🏢",
    },
    {
      id: 5,
      title: "B- Rare Blood Drive",
      description: "Urgent need for rare B- blood type. Every donation counts!",
      bloodType: "B-",
      goal: 80,
      collected: 32,
      startDate: "May 14, 2026",
      endDate: "May 21, 2026",
      location: "St. Mary's Hospital",
      urgency: "critical",
      participants: 28,
      image: "🆘",
    },
    {
      id: 6,
      title: "University Student Drive",
      description: "Campus-wide blood donation drive for college students.",
      bloodType: "All Types",
      goal: 200,
      collected: 156,
      startDate: "May 16, 2026",
      endDate: "May 23, 2026",
      location: "State University",
      urgency: "normal",
      participants: 112,
      image: "🎓",
    },
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "border-red-600 bg-red-50 dark:bg-red-900/20";
      case "high":
        return "border-orange-600 bg-orange-50 dark:bg-orange-900/20";
      default:
        return "border-green-600 bg-green-50 dark:bg-green-900/20";
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return "bg-green-600";
    if (percentage >= 75) return "bg-blue-600";
    if (percentage >= 50) return "bg-yellow-600";
    if (percentage >= 25) return "bg-orange-600";
    return "bg-red-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-red-600" />
            <h1 className="text-2xl font-bold">Donation Campaigns</h1>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")} size="sm">
            ← Back
          </Button>
        </div>
      </div>

      <div className="container py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Active Campaigns</span>
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold">6</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Total Collected</span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold">796</p>
            <p className="text-xs text-green-600 mt-2">units</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Total Goal</span>
              <Target className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-3xl font-bold">1,230</p>
            <p className="text-xs text-orange-600 mt-2">units</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Total Participants</span>
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold">486</p>
            <p className="text-xs text-purple-600 mt-2">donors</p>
          </div>
        </div>

        {/* Campaigns Grid */}
        <div className="space-y-6">
          {campaigns.map(campaign => {
            const percentage = (campaign.collected / campaign.goal) * 100;
            return (
              <div
                key={campaign.id}
                className={`glassmorphism p-6 rounded-xl border-l-4 ${getUrgencyColor(campaign.urgency)}`}
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Campaign Info */}
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-4xl">{campaign.image}</div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{campaign.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{campaign.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-blue-600" />
                            <span>{campaign.startDate} - {campaign.endDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-red-600" />
                            <span>{campaign.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-purple-600" />
                            <span>{campaign.participants} participants</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm font-bold">{campaign.collected}/{campaign.goal} units ({Math.round(percentage)}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className={`${getProgressColor(percentage)} h-3 rounded-full transition-all`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Blood Type & Action */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Blood Type Needed</p>
                      <div className="px-4 py-3 rounded-lg bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 font-bold text-center text-lg mb-4">
                        {campaign.bloodType}
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold w-fit ${
                        campaign.urgency === "critical" ? "bg-red-600 text-white" :
                        campaign.urgency === "high" ? "bg-orange-600 text-white" :
                        "bg-green-600 text-white"
                      }`}>
                        {campaign.urgency.toUpperCase()}
                      </div>
                    </div>
                    <Button className="w-full mt-4">
                      Donate Now
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Create Campaign CTA */}
        <div className="mt-12 glassmorphism p-8 rounded-xl text-center">
          <Heart className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Want to Start a Campaign?</h3>
          <p className="text-muted-foreground mb-6">Create a new blood donation campaign to help save lives in your community.</p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Create New Campaign
          </Button>
        </div>
      </div>
    </div>
  );
}
