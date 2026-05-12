import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import {
  Building2, AlertTriangle, Bell, LogOut,
  Loader2, Droplets, Activity, UserCheck,
  CheckCircle2, XCircle, Clock, Package
} from "lucide-react";

export default function HospitalDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "inventory" | "requests" | "verification">("overview");

  const profileQuery = trpc.hospital.getProfile.useQuery();
  const inventoryQuery = trpc.hospital.getBloodInventory.useQuery();
  const requestsQuery = trpc.hospital.getEmergencyRequests.useQuery();
  const donorsForReviewQuery = trpc.hospital.getDonorsForReview.useQuery();

  const verdictMutation = trpc.hospital.submitVerdict.useMutation({
    onSuccess: () => {
      toast.success("Verdict submitted successfully");
      donorsForReviewQuery.refetch();
    },
    onError: () => toast.error("Failed to submit verdict"),
  });

  const profile = profileQuery.data;
  const inventory = inventoryQuery.data || [];
  const requests = requestsQuery.data || [];
  const donorsForReview = donorsForReviewQuery.data || [];

  if (profileQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Activity },
    { id: "inventory" as const, label: "Blood Stock", icon: Droplets },
    { id: "requests" as const, label: "Requests", icon: AlertTriangle },
    { id: "verification" as const, label: "Verification", icon: UserCheck },
  ];

  const totalUnits = inventory.reduce((sum: number, item: any) => sum + (item.unitsAvailable || 0), 0);
  const activeRequests = requests.filter((r: any) => ["pending", "approved", "in_progress"].includes(r.status));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-blue-500" />
            <div>
              <h1 className="text-lg font-bold">{profile?.hospitalName || "Hospital"}</h1>
              <p className="text-xs text-muted-foreground">{profile?.city || "Hospital Dashboard"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/notifications">
              <Button variant="ghost" size="icon"><Bell className="h-5 w-5" /></Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={() => logout()}>
              <LogOut className="h-4 w-4 mr-1" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-6">
        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 bg-muted/50 p-1 rounded-lg w-fit overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-background shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <Package className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                  <p className="text-2xl font-bold">{totalUnits}</p>
                  <p className="text-xs text-muted-foreground">Total Units</p>
                </CardContent>
              </Card>
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-amber-500" />
                  <p className="text-2xl font-bold">{activeRequests.length}</p>
                  <p className="text-xs text-muted-foreground">Active Requests</p>
                </CardContent>
              </Card>
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <UserCheck className="h-6 w-6 mx-auto mb-2 text-purple-500" />
                  <p className="text-2xl font-bold">{donorsForReview.length}</p>
                  <p className="text-xs text-muted-foreground">Pending Reviews</p>
                </CardContent>
              </Card>
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <Droplets className="h-6 w-6 mx-auto mb-2 text-red-500" />
                  <p className="text-2xl font-bold">{inventory.length}</p>
                  <p className="text-xs text-muted-foreground">Blood Types</p>
                </CardContent>
              </Card>
            </div>

            {/* Hospital Info */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Hospital Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between"><span className="text-muted-foreground">Name:</span><span className="font-medium">{profile?.hospitalName}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">City:</span><span className="font-medium">{profile?.city || "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Phone:</span><span className="font-medium">{profile?.phone || "—"}</span></div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between"><span className="text-muted-foreground">Status:</span><Badge variant={profile?.isApproved ? "default" : "secondary"}>{profile?.isApproved ? "Approved" : "Pending"}</Badge></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Emergency:</span><Badge variant={(profile as any)?.emergencyServices ? "destructive" : "secondary"}>{(profile as any)?.emergencyServices ? "24/7" : "Standard"}</Badge></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Status:</span><Badge variant="default">{(profile as any)?.emergencyStatus || "Normal"}</Badge></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Blood Inventory Tab */}
        {activeTab === "inventory" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Droplets className="h-5 w-5 text-red-500" />
                Blood Inventory
              </CardTitle>
            </CardHeader>
            <CardContent>
              {inventory.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {inventory.map((item: any) => (
                    <div key={item.id} className="p-4 rounded-lg border text-center">
                      <p className="text-2xl font-bold text-red-600">{item.bloodGroup}</p>
                      <p className="text-3xl font-bold mt-2">{item.unitsAvailable}</p>
                      <p className="text-xs text-muted-foreground">units available</p>
                      <Badge
                        className="mt-2"
                        variant={item.unitsAvailable > 10 ? "default" : item.unitsAvailable > 3 ? "secondary" : "destructive"}
                      >
                        {item.unitsAvailable > 10 ? "Good" : item.unitsAvailable > 3 ? "Low" : "Critical"}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No inventory data available</p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Emergency Requests ({requests.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {requests.length > 0 ? (
                <div className="space-y-3">
                  {requests.map((req: any) => (
                    <div key={req.id} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${
                            req.urgencyLevel === "critical" ? "bg-red-500 animate-pulse" :
                            req.urgencyLevel === "high" ? "bg-orange-500" : "bg-amber-500"
                          }`} />
                          <span className="font-medium">{req.bloodGroup} - {req.unitsNeeded} units</span>
                        </div>
                        <Badge variant={
                          req.status === "pending" ? "secondary" :
                          req.status === "fulfilled" ? "default" : "destructive"
                        }>
                          {req.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{new Date(req.createdAt).toLocaleString()}</span>
                        <span>Urgency: {req.urgencyLevel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No emergency requests</p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Donor Verification Tab */}
        {activeTab === "verification" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-purple-500" />
                Donor Verification Queue ({donorsForReview.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {donorsForReview.length > 0 ? (
                <div className="space-y-4">
                  {donorsForReview.map((donor: any) => (
                    <div key={donor.id} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-medium">Donor #{donor.id} - {donor.bloodGroup}</p>
                          <p className="text-sm text-muted-foreground">{donor.city || "Unknown location"}</p>
                        </div>
                        <Badge variant="secondary">Pending Review</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm mb-3">
                        <div><span className="text-muted-foreground">Age:</span> {donor.age || "—"}</div>
                        <div><span className="text-muted-foreground">Weight:</span> {donor.weight ? `${donor.weight}kg` : "—"}</div>
                        <div><span className="text-muted-foreground">Hb:</span> {donor.hemoglobinLevel ? `${donor.hemoglobinLevel} g/dL` : "—"}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-700"
                          onClick={() => verdictMutation.mutate({ donorId: donor.id, status: "eligible", doctorVerdict: "Approved for donation" })}
                          disabled={verdictMutation.isPending}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-1" /> Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => verdictMutation.mutate({ donorId: donor.id, status: "ineligible", doctorVerdict: "Does not meet eligibility criteria" })}
                          disabled={verdictMutation.isPending}
                        >
                          <XCircle className="h-4 w-4 mr-1" /> Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <UserCheck className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No donors pending verification</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
