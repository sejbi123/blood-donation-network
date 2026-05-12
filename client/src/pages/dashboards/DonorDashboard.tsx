import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Link } from "wouter";
import {
  Heart, Droplets, MapPin, Calendar, Activity, Shield,
  Clock, TrendingUp, AlertTriangle, CheckCircle2, XCircle,
  Bell, LogOut, User, ChevronRight, Loader2
} from "lucide-react";

export default function DonorDashboard() {
  const { user, logout } = useAuth();
  const profileQuery = trpc.donor.getProfile.useQuery();
  const historyQuery = trpc.donor.getDonationHistory.useQuery();
  const notifCountQuery = trpc.notifications.getUnreadCount.useQuery();
  const emergenciesQuery = trpc.public.getActiveEmergencies.useQuery();

  const toggleAvailability = trpc.donor.toggleAvailability.useMutation({
    onSuccess: () => {
      profileQuery.refetch();
      toast.success("Availability updated!");
    },
    onError: () => toast.error("Failed to update availability"),
  });

  const profile = profileQuery.data;
  const donations = historyQuery.data || [];
  const unreadCount = notifCountQuery.data || 0;
  const emergencies = emergenciesQuery.data || [];

  const isEligible = profile?.donorEligibilityStatus === "eligible";
  const isPending = profile?.donorEligibilityStatus === "pendingReview";
  const isIneligible = profile?.donorEligibilityStatus === "ineligible";

  const daysSinceLastDonation = profile?.lastDonationDate
    ? Math.floor((Date.now() - new Date(profile.lastDonationDate).getTime()) / (1000 * 60 * 60 * 24))
    : null;

  const canDonateAgain = daysSinceLastDonation === null || daysSinceLastDonation >= 56;

  if (profileQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Heart className="h-6 w-6 text-red-500" />
            <div>
              <h1 className="text-lg font-bold">Donor Dashboard</h1>
              <p className="text-xs text-muted-foreground">Welcome, {user?.name || "Donor"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/notifications">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={() => logout()}>
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-6 space-y-6">
        {/* Eligibility Status Banner */}
        {!profile && (
          <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <div>
                  <p className="font-medium text-amber-800 dark:text-amber-200">Complete Your Health Profile</p>
                  <p className="text-sm text-amber-600 dark:text-amber-400">You need to complete your health profile before you can donate blood.</p>
                </div>
              </div>
              <Link href="/donor-health-profile">
                <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                  Complete Profile <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {isPending && (
          <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-800">
            <CardContent className="p-4 flex items-center gap-3">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-blue-800 dark:text-blue-200">Profile Under Review</p>
                <p className="text-sm text-blue-600 dark:text-blue-400">A medical professional is reviewing your health profile. You'll be notified once approved.</p>
              </div>
            </CardContent>
          </Card>
        )}

        {isIneligible && (
          <Card className="border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-800">
            <CardContent className="p-4 flex items-center gap-3">
              <XCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium text-red-800 dark:text-red-200">Not Eligible to Donate</p>
                <p className="text-sm text-red-600 dark:text-red-400">
                  Doctor's note: {profile?.doctorVerdict || "You are currently not eligible to donate blood."}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <Droplets className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{profile?.bloodGroup || "—"}</p>
              <p className="text-xs text-muted-foreground">Blood Group</p>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{profile?.totalDonations || 0}</p>
              <p className="text-xs text-muted-foreground">Total Donations</p>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{daysSinceLastDonation ?? "—"}</p>
              <p className="text-xs text-muted-foreground">Days Since Last</p>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <Shield className={`h-8 w-8 mx-auto mb-2 ${isEligible ? "text-emerald-500" : isPending ? "text-amber-500" : "text-red-500"}`} />
              <p className="text-2xl font-bold capitalize">{profile?.donorEligibilityStatus || "N/A"}</p>
              <p className="text-xs text-muted-foreground">Status</p>
            </CardContent>
          </Card>
        </div>

        {/* Availability Toggle + Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-500" />
                Availability Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-medium">Available for Emergency Donations</p>
                  <p className="text-sm text-muted-foreground">
                    {profile?.isAvailable ? "You will receive emergency alerts" : "You won't receive alerts"}
                  </p>
                </div>
                <Switch
                  checked={profile?.isAvailable ?? false}
                  onCheckedChange={(checked) => toggleAvailability.mutate({ isAvailable: checked })}
                  disabled={!isEligible || toggleAvailability.isPending}
                />
              </div>
              {!canDonateAgain && (
                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200">
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    You need to wait {56 - (daysSinceLastDonation || 0)} more days before your next donation (56-day minimum).
                  </p>
                </div>
              )}
              {canDonateAgain && isEligible && (
                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200">
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    You are eligible to donate blood now!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-5 w-5 text-red-500" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/donor-health-profile">
                <Button variant="outline" className="w-full justify-between">
                  Update Health Profile
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/live-map">
                <Button variant="outline" className="w-full justify-between">
                  View Emergency Map
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/hospitals">
                <Button variant="outline" className="w-full justify-between">
                  Find Nearby Hospitals
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button variant="outline" className="w-full justify-between">
                  Donor Leaderboard
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Active Emergencies */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Active Emergency Requests
            </CardTitle>
            <CardDescription>Blood requests that need donors</CardDescription>
          </CardHeader>
          <CardContent>
            {emergencies.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No active emergencies at this time.</p>
            ) : (
              <div className="space-y-3">
                {emergencies.slice(0, 5).map((e) => (
                  <div key={e.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        e.urgencyLevel === "critical" ? "bg-red-500 animate-pulse" :
                        e.urgencyLevel === "high" ? "bg-orange-500" :
                        e.urgencyLevel === "medium" ? "bg-amber-500" : "bg-blue-500"
                      }`} />
                      <div>
                        <p className="font-medium text-sm">
                          {e.bloodGroup} - {e.unitsNeeded} units needed
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Urgency: {e.urgencyLevel} | Hospital #{e.hospitalId}
                        </p>
                      </div>
                    </div>
                    <Badge variant={
                      e.urgencyLevel === "critical" ? "destructive" :
                      e.urgencyLevel === "high" ? "default" : "secondary"
                    }>
                      {e.urgencyLevel}
                    </Badge>
                  </div>
                ))}
                {emergencies.length > 5 && (
                  <Link href="/emergency-feed">
                    <Button variant="ghost" className="w-full text-red-600">
                      View all {emergencies.length} emergencies
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Donation History */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              Donation History
            </CardTitle>
            <CardDescription>Your recent blood donations</CardDescription>
          </CardHeader>
          <CardContent>
            {donations.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No donations recorded yet. Your first donation will appear here.</p>
            ) : (
              <div className="space-y-3">
                {donations.slice(0, 8).map((d) => (
                  <div key={d.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        d.status === "completed" ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                      }`}>
                        {d.status === "completed" ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{d.bloodGroup} - {d.unitsCollected} unit(s)</p>
                        <p className="text-xs text-muted-foreground">
                          {d.donationDate ? new Date(d.donationDate).toLocaleDateString() : "Scheduled"}
                        </p>
                      </div>
                    </div>
                    <Badge variant={d.status === "completed" ? "default" : "secondary"}>
                      {d.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Location Info */}
        {profile && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5 text-red-500" />
                Your Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">City</p>
                  <p className="font-medium">{profile.city || "Not set"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Address</p>
                  <p className="font-medium">{profile.address || "Not set"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
