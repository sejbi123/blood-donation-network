import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { AlertCircle, Droplet, MapPin } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";

export default function EmergencyRequest() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState<any>({
    bloodGroup: "O+",
    unitsNeeded: 1,
    urgencyLevel: "high",
    hospitalId: 1,
  });

  const createRequestMutation = trpc.emergency.create.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createRequestMutation.mutateAsync(formData as any);
      alert("Emergency request created successfully!");
      navigate("/dashboard");
    } catch (error) {
      alert("Failed to create emergency request");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="text-center">
          <p className="text-xl mb-4">Please log in to create an emergency request</p>
          <Button onClick={() => navigate("/")}>Go to Home</Button>
        </div>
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
          <AlertCircle className="w-12 h-12 text-red-600" />
          Emergency Blood Request
        </h1>
        <p className="text-xl text-muted-foreground">
          Create an urgent blood donation request
        </p>
      </div>

      {/* Form Section */}
      <section className="container py-8 max-w-2xl">
        <div className="glassmorphism p-8 rounded-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Blood Group */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Droplet className="w-4 h-4 text-red-600" />
                Blood Group Needed
              </label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value as any })}
                className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-600"
              >
                <option>O+</option>
                <option>O-</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>

            {/* Units Needed */}
            <div>
              <label className="block text-sm font-medium mb-2">Units Needed</label>
              <input
                type="number"
                min="1"
                max="10"
                value={formData.unitsNeeded}
                onChange={(e) => setFormData({ ...formData, unitsNeeded: parseInt(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Urgency Level */}
            <div>
              <label className="block text-sm font-medium mb-2">Urgency Level</label>
              <select
                value={formData.urgencyLevel}
                onChange={(e) => setFormData({ ...formData, urgencyLevel: e.target.value as any })}
                className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-600"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            {/* Hospital */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                Hospital
              </label>
              <select
                value={formData.hospitalId}
                onChange={(e) => setFormData({ ...formData, hospitalId: parseInt(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-600"
              >
                <option value="1">Select a hospital...</option>
                <option value="1">City General Hospital</option>
                <option value="2">Medical Center</option>
                <option value="3">Emergency Care Hospital</option>
              </select>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
              disabled={createRequestMutation.isPending}
            >
              {createRequestMutation.isPending ? "Creating..." : "Create Emergency Request"}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
