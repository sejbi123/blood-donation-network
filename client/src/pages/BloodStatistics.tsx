import { Button } from "@/components/ui/button";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Droplet, TrendingUp, Users, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function BloodStatistics() {
  const [, navigate] = useLocation();

  // Mock data for blood group distribution
  const bloodGroupData = [
    { name: "O+", value: 35, available: 450 },
    { name: "A+", value: 30, available: 380 },
    { name: "B+", value: 20, available: 250 },
    { name: "AB+", value: 8, available: 95 },
    { name: "O-", value: 4, available: 50 },
    { name: "A-", value: 2, available: 25 },
    { name: "B-", value: 1, available: 12 },
    { name: "AB-", value: 0.5, available: 8 },
  ];

  // Mock data for donation trends
  const donationTrends = [
    { month: "Jan", donations: 450, emergencies: 12, matched: 11 },
    { month: "Feb", donations: 520, emergencies: 15, matched: 14 },
    { month: "Mar", donations: 480, emergencies: 10, matched: 9 },
    { month: "Apr", donations: 610, emergencies: 18, matched: 17 },
    { month: "May", donations: 680, emergencies: 22, matched: 21 },
    { month: "Jun", donations: 720, emergencies: 25, matched: 24 },
  ];

  // Mock data for blood demand by type
  const demandData = [
    { name: "O+", demand: 45, supply: 50, status: "Adequate" },
    { name: "A+", demand: 35, supply: 38, status: "Adequate" },
    { name: "B+", demand: 25, supply: 25, status: "Critical" },
    { name: "AB+", demand: 10, supply: 9, status: "Low" },
    { name: "O-", demand: 8, supply: 5, status: "Critical" },
    { name: "A-", demand: 5, supply: 2, status: "Critical" },
    { name: "B-", demand: 3, supply: 1, status: "Critical" },
    { name: "AB-", demand: 2, supply: 1, status: "Critical" },
  ];

  const COLORS = ["#ef4444", "#f97316", "#eab308", "#84cc16", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart className="w-6 h-6 text-red-600" />
            <h1 className="text-2xl font-bold">National Blood Statistics</h1>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")} size="sm">
            ← Back
          </Button>
        </div>
      </div>

      <div className="container py-12">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Total Donors</span>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold">12,450</p>
            <p className="text-xs text-green-600 mt-2">↑ 5.2% this month</p>
          </div>

          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Blood Units Available</span>
              <Droplet className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold">1,270</p>
            <p className="text-xs text-orange-600 mt-2">⚠ 15% below target</p>
          </div>

          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Active Emergencies</span>
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-3xl font-bold">8</p>
            <p className="text-xs text-red-600 mt-2">2 critical</p>
          </div>

          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Success Rate</span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold">96.8%</p>
            <p className="text-xs text-green-600 mt-2">↑ 2.1% this month</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Blood Group Distribution */}
          <div className="glassmorphism p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-6">Blood Group Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bloodGroupData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {bloodGroupData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Donation Trends */}
          <div className="glassmorphism p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-6">Donation Trends (6 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={donationTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="donations" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="matched" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blood Demand vs Supply */}
        <div className="glassmorphism p-8 rounded-xl mb-8">
          <h3 className="text-xl font-bold mb-6">Blood Demand vs Supply</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={demandData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="demand" fill="#ef4444" name="Demand" />
              <Bar dataKey="supply" fill="#10b981" name="Supply" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Critical Blood Types */}
        <div className="glassmorphism p-8 rounded-xl">
          <h3 className="text-xl font-bold mb-6">Critical Blood Type Status</h3>
          <div className="space-y-4">
            {demandData.map(item => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-white/50 dark:bg-white/5 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white font-bold">
                    {item.name}
                  </div>
                  <div>
                    <p className="font-semibold">{item.name} Blood Type</p>
                    <p className="text-sm text-muted-foreground">Demand: {item.demand} units | Supply: {item.supply} units</p>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                  item.status === "Adequate" ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100" :
                  item.status === "Low" ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100" :
                  "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100"
                }`}>
                  {item.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
