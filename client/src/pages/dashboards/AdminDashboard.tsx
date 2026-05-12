import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useState } from "react";
import {
  Users, Heart, AlertTriangle, Activity, Shield,
  Bell, LogOut, BarChart3, Clock,
  TrendingUp, Loader2, UserCheck
} from "lucide-react";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "hospitals" | "emergencies" | "logs">("overview");

  const statsQuery = trpc.admin.getStats.useQuery();
  const usersQuery = trpc.admin.getAllUsers.useQuery();
  const hospitalsQuery = trpc.public.getHospitals.useQuery();
  const emergenciesQuery = trpc.public.getActiveEmergencies.useQuery();
  const donorsQuery = trpc.public.getAllDonors.useQuery();

  const stats = statsQuery.data;
  const allUsers = usersQuery.data || [];
  const allHospitals = hospitalsQuery.data || [];
  const emergencies = emergenciesQuery.data || [];
  const allDonors = donorsQuery.data || [];

  if (statsQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
      </div>
    );
  }

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: BarChart3 },
    { id: "users" as const, label: "Users", icon: Users },
    { id: "hospitals" as const, label: "Hospitals", icon: Heart },
    { id: "emergencies" as const, label: "Emergencies", icon: AlertTriangle },
    { id: "logs" as const, label: "Activity", icon: Activity },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-red-500" />
            <div>
              <h1 className="text-lg font-bold">Admin Panel</h1>
              <p className="text-xs text-muted-foreground">{user?.name || "Administrator"}</p>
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "Total Users", value: stats?.totalUsers || 0, icon: Users, color: "text-blue-600" },
                { label: "Donors", value: stats?.totalDonors || 0, icon: Heart, color: "text-red-600" },
                { label: "Hospitals", value: stats?.totalHospitals || 0, icon: Shield, color: "text-emerald-600" },
                { label: "Patients", value: stats?.totalPatients || 0, icon: UserCheck, color: "text-purple-600" },
                { label: "Emergencies", value: stats?.totalEmergencies || 0, icon: AlertTriangle, color: "text-amber-600" },
                { label: "Donations", value: stats?.totalDonations || 0, icon: TrendingUp, color: "text-cyan-600" },
              ].map((stat, i) => (
                <Card key={i} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                  <CardContent className="p-4 text-center">
                    <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    Active Emergencies
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-red-600">{emergencies.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {emergencies.filter(e => e.urgencyLevel === "critical").length} critical
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-emerald-500" />
                    Available Donors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-emerald-600">
                    {allDonors.filter((d: any) => d.isAvailable).length}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">of {allDonors.length} total</p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-500" />
                    Approved Hospitals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-blue-600">
                    {allHospitals.filter((h: any) => h.isApproved).length}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {allHospitals.filter((h: any) => !h.isApproved).length} pending
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Recent Emergency Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {emergencies.slice(0, 8).map(e => (
                    <div key={e.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          e.urgencyLevel === "critical" ? "bg-red-500 animate-pulse" :
                          e.urgencyLevel === "high" ? "bg-orange-500" : "bg-amber-500"
                        }`} />
                        <div>
                          <p className="font-medium text-sm">{e.bloodGroup} - {e.unitsNeeded} units</p>
                          <p className="text-xs text-muted-foreground">Hospital #{e.hospitalId} | {e.urgencyLevel}</p>
                        </div>
                      </div>
                      <Badge variant={e.status === "pending" ? "secondary" : e.status === "approved" ? "default" : "destructive"}>
                        {e.status}
                      </Badge>
                    </div>
                  ))}
                  {emergencies.length === 0 && (
                    <p className="text-center text-muted-foreground py-4">No active emergencies</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">User Management</CardTitle>
              <CardDescription>{allUsers.length} registered users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Name</th>
                      <th className="text-left py-3 px-2">Email</th>
                      <th className="text-left py-3 px-2">Role</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-left py-3 px-2">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.slice(0, 25).map((u: any) => (
                      <tr key={u.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-2 font-medium">{u.name || "—"}</td>
                        <td className="py-3 px-2 text-muted-foreground">{u.email || "—"}</td>
                        <td className="py-3 px-2">
                          <Badge variant={u.role === "admin" ? "destructive" : u.role === "hospital" ? "default" : "secondary"}>
                            {u.role}
                          </Badge>
                        </td>
                        <td className="py-3 px-2">
                          <Badge variant={u.isActive ? "default" : "secondary"}>
                            {u.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        <td className="py-3 px-2 text-muted-foreground">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Hospitals Tab */}
        {activeTab === "hospitals" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Hospital Management</CardTitle>
              <CardDescription>{allHospitals.length} registered hospitals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {allHospitals.slice(0, 20).map((h: any) => (
                  <div key={h.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div>
                      <p className="font-medium">{h.hospitalName}</p>
                      <p className="text-sm text-muted-foreground">{h.city || "Unknown"} | {h.phone || "No phone"}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={h.isApproved ? "default" : "secondary"}>
                        {h.isApproved ? "Approved" : "Pending"}
                      </Badge>
                      {h.emergencyServices && (
                        <Badge variant="destructive" className="text-xs">24/7</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Emergencies Tab */}
        {activeTab === "emergencies" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Emergency Monitoring</CardTitle>
              <CardDescription>{emergencies.length} active emergencies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {emergencies.map(e => (
                  <div key={e.id} className="p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${
                          e.urgencyLevel === "critical" ? "bg-red-500 animate-pulse" :
                          e.urgencyLevel === "high" ? "bg-orange-500" : "bg-amber-500"
                        }`} />
                        <span className="font-medium">{e.bloodGroup} - {e.unitsNeeded} units</span>
                      </div>
                      <Badge variant={
                        e.urgencyLevel === "critical" ? "destructive" :
                        e.urgencyLevel === "high" ? "default" : "secondary"
                      }>
                        {e.urgencyLevel}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div>Hospital: #{e.hospitalId}</div>
                      <div>Status: {e.status}</div>
                      <div>Created: {new Date(e.createdAt).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
                {emergencies.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No active emergencies</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Activity Logs Tab */}
        {activeTab === "logs" && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">System Activity</CardTitle>
              <CardDescription>Recent platform activity and events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { action: "New donor registered", time: "2 minutes ago", type: "info" },
                  { action: "Emergency request created - O+ critical", time: "5 minutes ago", type: "alert" },
                  { action: "Donor matched for emergency #42", time: "8 minutes ago", type: "success" },
                  { action: "Hospital QSUT approved", time: "15 minutes ago", type: "info" },
                  { action: "Blood inventory updated at Mother Teresa Hospital", time: "20 minutes ago", type: "info" },
                  { action: "Donation completed - A+ 1 unit", time: "30 minutes ago", type: "success" },
                  { action: "New patient registered", time: "45 minutes ago", type: "info" },
                  { action: "Emergency request fulfilled - B- 2 units", time: "1 hour ago", type: "success" },
                ].map((log, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border">
                    <div className={`w-2 h-2 rounded-full ${
                      log.type === "alert" ? "bg-red-500" :
                      log.type === "success" ? "bg-emerald-500" : "bg-blue-500"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{log.action}</p>
                      <p className="text-xs text-muted-foreground">{log.time}</p>
                    </div>
                    <Clock className="h-3 w-3 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
