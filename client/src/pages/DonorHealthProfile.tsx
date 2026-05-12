import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Heart, User, Activity, Shield, CheckCircle2, ChevronRight, ChevronLeft, Droplets } from "lucide-react";
import { Link, useLocation } from "wouter";

const STEPS = [
  { id: 1, title: "Personal Info", icon: User, description: "Basic details" },
  { id: 2, title: "Blood & Health", icon: Droplets, description: "Blood type & vitals" },
  { id: 3, title: "Medical History", icon: Activity, description: "Conditions & lifestyle" },
  { id: 4, title: "Review & Submit", icon: Shield, description: "Confirm eligibility" },
];

export default function DonorHealthProfile() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    bloodGroup: "" as string,
    age: "",
    weight: "",
    height: "",
    gender: "" as string,
    city: "",
    address: "",
    hemoglobinLevel: "",
    bloodPressureSystolic: "",
    bloodPressureDiastolic: "",
    hasDiabetes: false,
    hasHeartDisease: false,
    hasHIV: false,
    hasHepatitis: false,
    hasMalaria: false,
    recentSurgery: false,
    recentTattoo: false,
    currentMedications: "",
    smokingStatus: "" as string,
    alcoholUse: "" as string,
    pregnancyStatus: "notApplicable" as string,
  });

  const updateProfile = trpc.donor.updateProfile.useMutation({
    onSuccess: () => {
      toast.success("Health profile submitted successfully! A doctor will review your eligibility.");
      navigate("/dashboard");
    },
    onError: (err) => {
      toast.error("Failed to submit profile: " + err.message);
    },
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const payload: any = {
      bloodGroup: formData.bloodGroup || undefined,
      age: formData.age ? parseInt(formData.age) : undefined,
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      height: formData.height ? parseFloat(formData.height) : undefined,
      gender: formData.gender || undefined,
      city: formData.city || undefined,
      address: formData.address || undefined,
      hemoglobinLevel: formData.hemoglobinLevel ? parseFloat(formData.hemoglobinLevel) : undefined,
      bloodPressureSystolic: formData.bloodPressureSystolic ? parseInt(formData.bloodPressureSystolic) : undefined,
      bloodPressureDiastolic: formData.bloodPressureDiastolic ? parseInt(formData.bloodPressureDiastolic) : undefined,
      hasDiabetes: formData.hasDiabetes,
      hasHeartDisease: formData.hasHeartDisease,
      hasHIV: formData.hasHIV,
      hasHepatitis: formData.hasHepatitis,
      hasMalaria: formData.hasMalaria,
      recentSurgery: formData.recentSurgery,
      recentTattoo: formData.recentTattoo,
      currentMedications: formData.currentMedications || undefined,
      smokingStatus: formData.smokingStatus || undefined,
      alcoholUse: formData.alcoholUse || undefined,
      pregnancyStatus: formData.pregnancyStatus || undefined,
    };

    // Remove undefined values
    Object.keys(payload).forEach(key => {
      if (payload[key] === undefined) delete payload[key];
    });

    updateProfile.mutate(payload);
  };

  const progress = (step / STEPS.length) * 100;

  const canProceed = () => {
    switch (step) {
      case 1: return formData.age && formData.gender && formData.city;
      case 2: return formData.bloodGroup;
      case 3: return true;
      case 4: return true;
      default: return true;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-white dark:from-slate-900 dark:to-slate-800">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="p-8 text-center">
            <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Authentication Required</h2>
            <p className="text-muted-foreground mb-4">Please log in to complete your donor health profile.</p>
            <Link href="/">
              <Button>Return Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Dashboard
              </Button>
            </Link>
            <Heart className="h-5 w-5 text-red-500" />
            <h1 className="text-lg font-bold">Donor Health Profile</h1>
          </div>
          <Badge variant="secondary">Step {step} of {STEPS.length}</Badge>
        </div>
      </header>

      <div className="container max-w-3xl py-8">
        {/* Progress */}
        <div className="mb-8">
          <Progress value={progress} className="h-2 mb-4" />
          <div className="flex justify-between">
            {STEPS.map((s) => (
              <div key={s.id} className={`flex flex-col items-center gap-1 ${step >= s.id ? "text-red-600" : "text-muted-foreground"}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  step > s.id ? "bg-red-600 border-red-600 text-white" :
                  step === s.id ? "border-red-600 text-red-600" :
                  "border-muted text-muted-foreground"
                }`}>
                  {step > s.id ? <CheckCircle2 className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
                </div>
                <span className="text-xs font-medium hidden sm:block">{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Personal Info */}
        {step === 1 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-red-500" />
                Personal Information
              </CardTitle>
              <CardDescription>Tell us about yourself so we can match you with patients in need.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    min="18"
                    max="65"
                    placeholder="e.g. 28"
                    value={formData.age}
                    onChange={(e) => updateField("age", e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Must be between 18-65 years</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(v) => updateField("gender", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    min="45"
                    max="200"
                    placeholder="e.g. 70"
                    value={formData.weight}
                    onChange={(e) => updateField("weight", e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Minimum 50kg for donation</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    min="100"
                    max="250"
                    placeholder="e.g. 175"
                    value={formData.height}
                    onChange={(e) => updateField("height", e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Select value={formData.city} onValueChange={(v) => updateField("city", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Tiranë", "Durrës", "Vlorë", "Shkodër", "Elbasan", "Korçë", "Fier", "Berat", "Lushnjë", "Gjirokastër", "Sarandë", "Lezhë", "Kavajë", "Pogradec", "Kukës"].map(city => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="Street address"
                    value={formData.address}
                    onChange={(e) => updateField("address", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Blood & Health */}
        {step === 2 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-5 w-5 text-red-500" />
                Blood Type & Vitals
              </CardTitle>
              <CardDescription>Your blood type and current health measurements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Blood Group *</Label>
                <div className="grid grid-cols-4 gap-3">
                  {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map(bg => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => updateField("bloodGroup", bg)}
                      className={`p-3 rounded-lg border-2 text-center font-bold transition-all ${
                        formData.bloodGroup === bg
                          ? "border-red-500 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 scale-105"
                          : "border-border hover:border-red-300 hover:bg-red-50/50"
                      }`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hemoglobin">Hemoglobin (g/dL)</Label>
                  <Input
                    id="hemoglobin"
                    type="number"
                    step="0.1"
                    min="8"
                    max="20"
                    placeholder="e.g. 14.5"
                    value={formData.hemoglobinLevel}
                    onChange={(e) => updateField("hemoglobinLevel", e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Min 12.5 for women, 13.0 for men</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bpSystolic">BP Systolic (mmHg)</Label>
                  <Input
                    id="bpSystolic"
                    type="number"
                    min="80"
                    max="200"
                    placeholder="e.g. 120"
                    value={formData.bloodPressureSystolic}
                    onChange={(e) => updateField("bloodPressureSystolic", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bpDiastolic">BP Diastolic (mmHg)</Label>
                  <Input
                    id="bpDiastolic"
                    type="number"
                    min="40"
                    max="130"
                    placeholder="e.g. 80"
                    value={formData.bloodPressureDiastolic}
                    onChange={(e) => updateField("bloodPressureDiastolic", e.target.value)}
                  />
                </div>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Note:</strong> Normal blood pressure for donation is between 90/60 and 180/100 mmHg. 
                  Hemoglobin must be at least 12.5 g/dL for women and 13.0 g/dL for men.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Medical History */}
        {step === 3 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-500" />
                Medical History & Lifestyle
              </CardTitle>
              <CardDescription>This information helps determine your eligibility to donate blood safely.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Medical Conditions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { field: "hasDiabetes", label: "Diabetes", desc: "Type 1 or Type 2" },
                    { field: "hasHeartDisease", label: "Heart Disease", desc: "Any cardiovascular condition" },
                    { field: "hasHIV", label: "HIV/AIDS", desc: "Permanent deferral" },
                    { field: "hasHepatitis", label: "Hepatitis B/C", desc: "Permanent deferral" },
                    { field: "hasMalaria", label: "Malaria", desc: "Within last 3 years" },
                    { field: "recentSurgery", label: "Recent Surgery", desc: "Within last 6 months" },
                    { field: "recentTattoo", label: "Recent Tattoo/Piercing", desc: "Within last 12 months" },
                  ].map(item => (
                    <div key={item.field} className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch
                        checked={(formData as any)[item.field]}
                        onCheckedChange={(v) => updateField(item.field, v)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Lifestyle</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Smoking Status</Label>
                    <Select value={formData.smokingStatus} onValueChange={(v) => updateField("smokingStatus", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never smoked</SelectItem>
                        <SelectItem value="former">Former smoker</SelectItem>
                        <SelectItem value="current">Current smoker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Alcohol Use</Label>
                    <Select value={formData.alcoholUse} onValueChange={(v) => updateField("alcoholUse", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select usage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="occasional">Occasional</SelectItem>
                        <SelectItem value="regular">Regular</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {formData.gender === "female" && (
                  <div className="space-y-2">
                    <Label>Pregnancy Status</Label>
                    <Select value={formData.pregnancyStatus} onValueChange={(v) => updateField("pregnancyStatus", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="notPregnant">Not pregnant</SelectItem>
                        <SelectItem value="pregnant">Currently pregnant</SelectItem>
                        <SelectItem value="recentlyPregnant">Recently pregnant (last 6 months)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="medications">Current Medications</Label>
                  <Input
                    id="medications"
                    placeholder="List any medications you are currently taking"
                    value={formData.currentMedications}
                    onChange={(e) => updateField("currentMedications", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Review & Submit */}
        {step === 4 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-red-500" />
                Review Your Information
              </CardTitle>
              <CardDescription>Please review your health profile before submitting for doctor review.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase">Personal</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Age:</span><span className="font-medium">{formData.age || "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Gender:</span><span className="font-medium capitalize">{formData.gender || "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Weight:</span><span className="font-medium">{formData.weight ? `${formData.weight} kg` : "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Height:</span><span className="font-medium">{formData.height ? `${formData.height} cm` : "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">City:</span><span className="font-medium">{formData.city || "—"}</span></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase">Health</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Blood Group:</span><Badge variant="destructive">{formData.bloodGroup || "—"}</Badge></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Hemoglobin:</span><span className="font-medium">{formData.hemoglobinLevel ? `${formData.hemoglobinLevel} g/dL` : "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Blood Pressure:</span><span className="font-medium">{formData.bloodPressureSystolic && formData.bloodPressureDiastolic ? `${formData.bloodPressureSystolic}/${formData.bloodPressureDiastolic}` : "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Smoking:</span><span className="font-medium capitalize">{formData.smokingStatus || "—"}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Alcohol:</span><span className="font-medium capitalize">{formData.alcoholUse || "—"}</span></div>
                  </div>
                </div>
              </div>

              {/* Conditions summary */}
              <div className="space-y-3">
                <h3 className="font-semibold text-sm text-muted-foreground uppercase">Medical Conditions</h3>
                <div className="flex flex-wrap gap-2">
                  {formData.hasDiabetes && <Badge variant="outline" className="text-amber-600 border-amber-300">Diabetes</Badge>}
                  {formData.hasHeartDisease && <Badge variant="outline" className="text-amber-600 border-amber-300">Heart Disease</Badge>}
                  {formData.hasHIV && <Badge variant="destructive">HIV</Badge>}
                  {formData.hasHepatitis && <Badge variant="destructive">Hepatitis</Badge>}
                  {formData.hasMalaria && <Badge variant="outline" className="text-amber-600 border-amber-300">Malaria</Badge>}
                  {formData.recentSurgery && <Badge variant="outline" className="text-amber-600 border-amber-300">Recent Surgery</Badge>}
                  {formData.recentTattoo && <Badge variant="outline" className="text-amber-600 border-amber-300">Recent Tattoo</Badge>}
                  {!formData.hasDiabetes && !formData.hasHeartDisease && !formData.hasHIV && !formData.hasHepatitis && !formData.hasMalaria && !formData.recentSurgery && !formData.recentTattoo && (
                    <Badge className="bg-emerald-500 text-white">No conditions reported</Badge>
                  )}
                </div>
              </div>

              {/* Eligibility preview */}
              <div className={`p-4 rounded-lg border ${
                formData.hasHIV || formData.hasHepatitis 
                  ? "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800" 
                  : "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
              }`}>
                <p className={`text-sm font-medium ${
                  formData.hasHIV || formData.hasHepatitis ? "text-red-800 dark:text-red-200" : "text-emerald-800 dark:text-emerald-200"
                }`}>
                  {formData.hasHIV || formData.hasHepatitis
                    ? "⚠️ Based on your medical history, you may not be eligible to donate. A doctor will review your profile."
                    : "✅ Based on your information, you appear to be a good candidate for blood donation. A doctor will confirm your eligibility."}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-muted/50 border">
                <p className="text-xs text-muted-foreground">
                  By submitting this form, you confirm that the information provided is accurate to the best of your knowledge. 
                  A medical professional will review your profile and determine your eligibility to donate blood.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          {step < STEPS.length ? (
            <Button
              onClick={() => setStep(s => Math.min(STEPS.length, s + 1))}
              disabled={!canProceed()}
              className="bg-red-600 hover:bg-red-700"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={updateProfile.isPending}
              className="bg-red-600 hover:bg-red-700"
            >
              {updateProfile.isPending ? "Submitting..." : "Submit for Review"}
              <CheckCircle2 className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
