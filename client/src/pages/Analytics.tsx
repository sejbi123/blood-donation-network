import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Analytics() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  // Sample data for charts
  const donationsByMonth = [
    { month: "Jan", donations: 120 },
    { month: "Feb", donations: 150 },
    { month: "Mar", donations: 180 },
    { month: "Apr", donations: 200 },
    { month: "May", donations: 220 },
    { month: "Jun", donations: 250 },
  ];

  const bloodGroupDemand = [
    { name: "O+", value: 35 },
    { name: "O-", value: 15 },
    { name: "A+", value: 25 },
    { name: "B+", value: 15 },
    { name: "AB+", value: 5 },
    { name: "AB-", value: 5 },
  ];

  const emergencyResponseData = [
    { month: "Jan", responseRate: 85 },
    { month: "Feb", responseRate: 88 },
    { month: "Mar", responseRate: 90 },
    { month: "Apr", responseRate: 92 },
    { month: "May", responseRate: 94 },
    { month: "Jun", responseRate: 96 },
  ];

  const COLORS = ["#dc2626", "#ef4444", "#f87171", "#fca5a5", "#fecaca", "#fee2e2"];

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
          <BarChart3 className="w-12 h-12 text-purple-600" />
          Analytics Dashboard
        </h1>
        <p className="text-xl text-muted-foreground">
          Track donations, emergencies, and platform metrics
        </p>
      </div>

      {/* Charts Section */}
      <div className="container py-8 space-y-8">
        {/* Donations by Month */}
        <div className="glassmorphism p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-red-600" />
            Donations by Month
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={donationsByMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="donations" fill="#dc2626" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Blood Group Demand */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glassmorphism p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">Blood Group Demand</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bloodGroupDemand}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {bloodGroupDemand.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Emergency Response Rate */}
          <div className="glassmorphism p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">Emergency Response Rate</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={emergencyResponseData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="responseRate" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="glassmorphism p-6 rounded-xl text-center">
            <p className="text-4xl font-bold text-red-600 mb-2">2,450</p>
            <p className="text-muted-foreground">Total Donations</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">1,200+</p>
            <p className="text-muted-foreground">Lives Saved</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl text-center">
            <p className="text-4xl font-bold text-green-600 mb-2">96%</p>
            <p className="text-muted-foreground">Response Rate</p>
          </div>
          <div className="glassmorphism p-6 rounded-xl text-center">
            <p className="text-4xl font-bold text-purple-600 mb-2">450</p>
            <p className="text-muted-foreground">Active Donors</p>
          </div>
        </div>
      </div>
    </div>
  );
}
