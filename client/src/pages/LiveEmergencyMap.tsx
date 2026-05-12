import { useState, useRef, useCallback } from "react";
import { MapView } from "@/components/Map";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  MapPin, AlertTriangle, Droplets, Building2, Users,
  Eye, EyeOff, Loader2, Activity, ArrowLeft
} from "lucide-react";

export default function LiveEmergencyMap() {
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [showHospitals, setShowHospitals] = useState(true);
  const [showDonors, setShowDonors] = useState(true);
  const [showEmergencies, setShowEmergencies] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const hospitalsQuery = trpc.public.getHospitals.useQuery();
  const donorsQuery = trpc.public.getAvailableDonors.useQuery();
  const emergenciesQuery = trpc.public.getActiveEmergencies.useQuery();

  const hospitals = hospitalsQuery.data || [];
  const donors = donorsQuery.data || [];
  const emergencies = emergenciesQuery.data || [];

  const handleMapReady = useCallback((mapInstance: google.maps.Map) => {
    mapRef.current = mapInstance;
    // Center on Albania
    mapInstance.setCenter({ lat: 41.3275, lng: 19.8187 });
    mapInstance.setZoom(8);
    addMarkers(mapInstance);
  }, [hospitals, donors, emergencies]);

  const addMarkers = (mapInstance: google.maps.Map) => {
    // Clear existing markers
    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];

    // Hospital markers
    if (showHospitals) {
      hospitals.forEach((h: any) => {
        if (h.latitude && h.longitude) {
          const marker = new google.maps.Marker({
            position: { lat: parseFloat(h.latitude), lng: parseFloat(h.longitude) },
            map: mapInstance,
            title: h.hospitalName,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: "#3b82f6",
              fillOpacity: 0.9,
              strokeColor: "#1d4ed8",
              strokeWeight: 2,
            },
          });
          marker.addListener("click", () => setSelectedItem({ type: "hospital", data: h }));
          markersRef.current.push(marker);
        }
      });
    }

    // Donor markers
    if (showDonors) {
      donors.forEach((d: any) => {
        if (d.latitude && d.longitude) {
          const marker = new google.maps.Marker({
            position: { lat: parseFloat(d.latitude), lng: parseFloat(d.longitude) },
            map: mapInstance,
            title: `Donor - ${d.bloodGroup}`,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 7,
              fillColor: d.isAvailable ? "#22c55e" : "#6b7280",
              fillOpacity: 0.8,
              strokeColor: d.isAvailable ? "#16a34a" : "#4b5563",
              strokeWeight: 2,
            },
          });
          marker.addListener("click", () => setSelectedItem({ type: "donor", data: d }));
          markersRef.current.push(marker);
        }
      });
    }

    // Emergency markers
    if (showEmergencies) {
      emergencies.forEach((e: any) => {
        if (e.latitude && e.longitude) {
          const marker = new google.maps.Marker({
            position: { lat: parseFloat(e.latitude), lng: parseFloat(e.longitude) },
            map: mapInstance,
            title: `Emergency - ${e.bloodGroup}`,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 12,
              fillColor: e.urgencyLevel === "critical" ? "#ef4444" : e.urgencyLevel === "high" ? "#f97316" : "#eab308",
              fillOpacity: 0.9,
              strokeColor: "#991b1b",
              strokeWeight: 3,
            },
          });
          marker.addListener("click", () => setSelectedItem({ type: "emergency", data: e }));
          markersRef.current.push(marker);
        }
      });
    }
  };

  // Re-add markers when filters change
  const updateMarkers = () => {
    if (mapRef.current) addMarkers(mapRef.current);
  };

  if (hospitalsQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-background/90 backdrop-blur-xl border-b border-border/50 z-50">
        <div className="container flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
            </Link>
            <Activity className="h-5 w-5 text-red-500" />
            <h1 className="text-lg font-bold">Live Emergency Map</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="bg-blue-600">{hospitals.length} Hospitals</Badge>
            <Badge variant="default" className="bg-emerald-600">{donors.length} Donors</Badge>
            <Badge variant="destructive">{emergencies.length} Emergencies</Badge>
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Map */}
        <div className="flex-1">
          <MapView onMapReady={handleMapReady} />
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-background/95 backdrop-blur-xl border-l border-border/50 overflow-y-auto p-4 space-y-4">
          {/* Filter Controls */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Map Layers</h3>
            <div className="space-y-1">
              <button
                onClick={() => { setShowHospitals(!showHospitals); setTimeout(updateMarkers, 50); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${showHospitals ? "bg-blue-50 text-blue-700 dark:bg-blue-950" : "bg-muted/50"}`}
              >
                {showHospitals ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <Building2 className="h-4 w-4" />
                Hospitals ({hospitals.length})
              </button>
              <button
                onClick={() => { setShowDonors(!showDonors); setTimeout(updateMarkers, 50); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${showDonors ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950" : "bg-muted/50"}`}
              >
                {showDonors ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <Users className="h-4 w-4" />
                Donors ({donors.length})
              </button>
              <button
                onClick={() => { setShowEmergencies(!showEmergencies); setTimeout(updateMarkers, 50); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${showEmergencies ? "bg-red-50 text-red-700 dark:bg-red-950" : "bg-muted/50"}`}
              >
                {showEmergencies ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <AlertTriangle className="h-4 w-4" />
                Emergencies ({emergencies.length})
              </button>
            </div>
          </div>

          {/* Selected Item Details */}
          {selectedItem && (
            <div className="p-4 rounded-lg border bg-card">
              {selectedItem.type === "hospital" && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-5 w-5 text-blue-500" />
                    <h4 className="font-semibold">{selectedItem.data.hospitalName}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedItem.data.city}</p>
                  <p className="text-sm text-muted-foreground">{selectedItem.data.phone || "No phone"}</p>
                  <Badge className="mt-2" variant={selectedItem.data.isApproved ? "default" : "secondary"}>
                    {selectedItem.data.isApproved ? "Approved" : "Pending"}
                  </Badge>
                </div>
              )}
              {selectedItem.type === "donor" && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="h-5 w-5 text-red-500" />
                    <h4 className="font-semibold">Donor - {selectedItem.data.bloodGroup}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedItem.data.city || "Unknown location"}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant={selectedItem.data.isAvailable ? "default" : "secondary"}>
                      {selectedItem.data.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                    <Badge variant="secondary">{selectedItem.data.totalDonations || 0} donations</Badge>
                  </div>
                </div>
              )}
              {selectedItem.type === "emergency" && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <h4 className="font-semibold">Emergency - {selectedItem.data.bloodGroup}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedItem.data.unitsNeeded} units needed</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="destructive">{selectedItem.data.urgencyLevel}</Badge>
                    <Badge variant="secondary">{selectedItem.data.status}</Badge>
                  </div>
                </div>
              )}
              <Button variant="ghost" size="sm" className="mt-3 w-full" onClick={() => setSelectedItem(null)}>
                Close
              </Button>
            </div>
          )}

          {/* Live Emergency Feed */}
          <div>
            <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Active Emergencies
            </h3>
            <div className="space-y-2">
              {emergencies.slice(0, 6).map((e: any) => (
                <div key={e.id} className="p-3 rounded-lg border text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{e.bloodGroup} - {e.unitsNeeded}u</span>
                    <Badge variant="destructive" className="text-xs">{e.urgencyLevel}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(e.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
              {emergencies.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No active emergencies</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
