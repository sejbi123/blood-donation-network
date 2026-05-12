import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Heart, AlertTriangle, Clock, Bell, LogOut,
  Loader2, Plus, Activity, MapPin, Droplets, CheckCircle2
} from "lucide-react";

export default function PatientDashboard() {
  const { user, logout } = useAuth();
  const profileQuery = trpc.patient.getProfile.useQuery();
  const requestsQuery = trpc.patient.getMyRequests.useQuery();

  const profile = profileQuery.data;
  const requests = requestsQuery.data || [];

  if (profileQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
      </div>
    );
  }

  const activeRequests = requests.filter((r: any) => ["pending", "approved", "in_progress"].includes(r.status));
  const completedRequests = requests.filter((r: any) => r.status === "fulfilled");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Heart className="h-6 w-6 text-red-500" />
            <div>
              <h1 className="text-lg font-bold">Patient Portal</h1>
              <p className="text-xs text-muted-foreground">{user?.name || "Patient"}</p>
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

      <div className="container py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <Droplets className="h-6 w-6 mx-auto mb-2 text-red-500" />
              <p className="text-2xl font-bold">{profile?.bloodGroup || "—"}</p>
              <p className="text-xs text-muted-foreground">Blood Group</p>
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
              <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-emerald-500" />
              <p className="text-2xl font-bold">{completedRequests.length}</p>
              <p className="text-xs text-muted-foreground">Fulfilled</p>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <Activity className="h-6 w-6 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl font-bold">{requests.length}</p>
              <p className="text-xs text-muted-foreground">Total Requests</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/emergency-request">
            <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02]">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Plus className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">New Emergency Request</h3>
                  <p className="text-sm text-white/80">Create an urgent blood request</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/hospitals">
            <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02]">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Find Hospitals</h3>
                  <p className="text-sm text-white/80">Locate nearby blood banks</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Active Requests */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-500" />
              Active Blood Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeRequests.length > 0 ? (
              <div className="space-y-3">
                {activeRequests.map((req: any) => (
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
                        req.status === "approved" ? "default" : "destructive"
                      }>
                        {req.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Urgency: {req.urgencyLevel}</span>
                      <span>Hospital: #{req.hospitalId}</span>
                      <span>Created: {new Date(req.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <AlertTriangle className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No active blood requests</p>
                <Link href="/emergency-request">
                  <Button className="mt-4" variant="default">Create Emergency Request</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Request History */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-500" />
              Request History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {requests.length > 0 ? (
              <div className="space-y-2">
                {requests.slice(0, 10).map((req: any) => (
                  <div key={req.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Droplets className="h-4 w-4 text-red-500" />
                      <div>
                        <p className="text-sm font-medium">{req.bloodGroup} - {req.unitsNeeded} units</p>
                        <p className="text-xs text-muted-foreground">{new Date(req.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Badge variant={
                      req.status === "fulfilled" ? "default" :
                      req.status === "cancelled" ? "destructive" : "secondary"
                    }>
                      {req.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">No request history yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
