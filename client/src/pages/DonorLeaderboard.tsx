import { Button } from "@/components/ui/button";
import { Trophy, Medal, Star, Heart, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

interface TopDonor {
  rank: number;
  name: string;
  bloodGroup: string;
  totalDonations: number;
  reliabilityScore: number;
  responseRate: number;
  lastDonation: string;
  badge: "gold" | "silver" | "bronze" | "none";
}

export default function DonorLeaderboard() {
  const [, navigate] = useLocation();
  const [sortBy, setSortBy] = useState<"donations" | "reliability" | "response">("donations");

  // Mock leaderboard data
  const donors: TopDonor[] = [
    {
      rank: 1,
      name: "John Smith",
      bloodGroup: "O+",
      totalDonations: 45,
      reliabilityScore: 4.9,
      responseRate: 98,
      lastDonation: "2 days ago",
      badge: "gold",
    },
    {
      rank: 2,
      name: "Sarah Johnson",
      bloodGroup: "A+",
      totalDonations: 38,
      reliabilityScore: 4.8,
      responseRate: 96,
      lastDonation: "1 week ago",
      badge: "silver",
    },
    {
      rank: 3,
      name: "Michael Chen",
      bloodGroup: "O-",
      totalDonations: 52,
      reliabilityScore: 5.0,
      responseRate: 100,
      lastDonation: "3 days ago",
      badge: "bronze",
    },
    {
      rank: 4,
      name: "Emma Wilson",
      bloodGroup: "B+",
      totalDonations: 31,
      reliabilityScore: 4.7,
      responseRate: 94,
      lastDonation: "5 days ago",
      badge: "none",
    },
    {
      rank: 5,
      name: "David Brown",
      bloodGroup: "AB+",
      totalDonations: 28,
      reliabilityScore: 4.6,
      responseRate: 92,
      lastDonation: "1 week ago",
      badge: "none",
    },
    {
      rank: 6,
      name: "Lisa Anderson",
      bloodGroup: "O+",
      totalDonations: 35,
      reliabilityScore: 4.8,
      responseRate: 95,
      lastDonation: "4 days ago",
      badge: "none",
    },
    {
      rank: 7,
      name: "James Martinez",
      bloodGroup: "A-",
      totalDonations: 42,
      reliabilityScore: 4.9,
      responseRate: 97,
      lastDonation: "2 weeks ago",
      badge: "none",
    },
    {
      rank: 8,
      name: "Jessica Lee",
      bloodGroup: "B-",
      totalDonations: 25,
      reliabilityScore: 4.5,
      responseRate: 90,
      lastDonation: "3 weeks ago",
      badge: "none",
    },
  ];

  const sortedDonors = [...donors].sort((a, b) => {
    switch (sortBy) {
      case "donations":
        return b.totalDonations - a.totalDonations;
      case "reliability":
        return b.reliabilityScore - a.reliabilityScore;
      case "response":
        return b.responseRate - a.responseRate;
      default:
        return 0;
    }
  });

  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case "gold":
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case "silver":
        return <Medal className="w-6 h-6 text-gray-400" />;
      case "bronze":
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <h1 className="text-2xl font-bold">Donor Leaderboard</h1>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")} size="sm">
            ← Back
          </Button>
        </div>
      </div>

      <div className="container py-12">
        {/* Sort Controls */}
        <div className="glassmorphism p-6 rounded-xl mb-8">
          <p className="text-sm font-medium mb-4">Sort By:</p>
          <div className="flex gap-3">
            <Button
              variant={sortBy === "donations" ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy("donations")}
              className="flex items-center gap-2"
            >
              <Heart className="w-4 h-4" />
              Total Donations
            </Button>
            <Button
              variant={sortBy === "reliability" ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy("reliability")}
              className="flex items-center gap-2"
            >
              <Star className="w-4 h-4" />
              Reliability Score
            </Button>
            <Button
              variant={sortBy === "response" ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy("response")}
              className="flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              Response Rate
            </Button>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-4">
          {sortedDonors.map((donor, index) => (
            <div
              key={donor.rank}
              className={`glassmorphism p-6 rounded-xl flex items-center justify-between hover:shadow-lg transition-all ${
                index < 3 ? "border-l-4 " : ""
              }${index === 0 ? "border-yellow-500" : index === 1 ? "border-gray-400" : index === 2 ? "border-orange-600" : ""}`}
            >
              <div className="flex items-center gap-6 flex-1">
                {/* Rank Badge */}
                <div className="flex items-center justify-center">
                  {getBadgeIcon(donor.badge) || (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                  )}
                </div>

                {/* Donor Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold">{donor.name}</h3>
                    <span className="px-3 py-1 rounded-full bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 text-sm font-semibold">
                      {donor.bloodGroup}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">Last donation: {donor.lastDonation}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">{donor.totalDonations}</p>
                    <p className="text-xs text-muted-foreground">Donations</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-yellow-500">★ {donor.reliabilityScore.toFixed(1)}</p>
                    <p className="text-xs text-muted-foreground">Reliability</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{donor.responseRate}%</p>
                    <p className="text-xs text-muted-foreground">Response Rate</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button size="sm" className="ml-4">
                View Profile
              </Button>
            </div>
          ))}
        </div>

        {/* Achievement Info */}
        <div className="mt-12 glassmorphism p-8 rounded-xl">
          <h3 className="text-xl font-bold mb-6">Achievement Badges</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <Trophy className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="font-semibold">Gold Badge</p>
                <p className="text-sm text-muted-foreground">40+ successful donations</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900/20 rounded-lg">
              <Medal className="w-8 h-8 text-gray-400" />
              <div>
                <p className="font-semibold">Silver Badge</p>
                <p className="text-sm text-muted-foreground">30+ successful donations</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <Medal className="w-8 h-8 text-orange-600" />
              <div>
                <p className="font-semibold">Bronze Badge</p>
                <p className="text-sm text-muted-foreground">20+ successful donations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
