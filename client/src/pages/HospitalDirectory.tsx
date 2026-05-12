import { useRef, useState, useCallback, useMemo, useEffect } from "react";
import { MapView } from "@/components/Map";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, MapPin, Phone, Clock, Building2, ChevronLeft, Navigation } from "lucide-react";
import { Link } from "wouter";

export default function HospitalDirectory() {
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedHospital, setSelectedHospital] = useState<any>(null);
  const [mapReady, setMapReady] = useState(false);

  const { data: hospitals, isLoading } = trpc.public.getAllHospitals.useQuery();

  const cities = useMemo(() => {
    if (!hospitals) return [];
    const citySet = new Set(hospitals.map((h: any) => h.city).filter(Boolean));
    return Array.from(citySet).sort() as string[];
  }, [hospitals]);

  const filteredHospitals = useMemo(() => {
    if (!hospitals) return [];
    return hospitals.filter((h: any) => {
      const matchesSearch = !searchQuery || 
        h.hospitalName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (h.city && h.city.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (h.address && h.address.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCity = !selectedCity || h.city === selectedCity;
      return matchesSearch && matchesCity;
    });
  }, [hospitals, searchQuery, selectedCity]);

  const getStatusColor = (status: string | null) => {
    switch (status) {
      case "critical": return "bg-red-500";
      case "busy": return "bg-amber-500";
      default: return "bg-emerald-500";
    }
  };

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case "critical": return <Badge variant="destructive" className="text-xs">Critical</Badge>;
      case "busy": return <Badge className="bg-amber-500 text-white text-xs">Busy</Badge>;
      default: return <Badge className="bg-emerald-500 text-white text-xs">Normal</Badge>;
    }
  };

  const addMarkers = useCallback((hospitalList: any[]) => {
    if (!mapRef.current) return;
    
    // Clear existing markers
    markersRef.current.forEach(m => (m.map = null));
    markersRef.current = [];

    hospitalList.forEach((hospital: any) => {
      if (!hospital.latitude || !hospital.longitude) return;

      const statusColor = hospital.emergencyStatus === "critical" ? "#ef4444" : 
                          hospital.emergencyStatus === "busy" ? "#f59e0b" : "#10b981";

      const markerContent = document.createElement("div");
      markerContent.innerHTML = `
        <div style="
          background: ${statusColor};
          border: 3px solid white;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          cursor: pointer;
          transition: transform 0.2s;
        ">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>
          </svg>
        </div>
      `;

      const marker = new google.maps.marker.AdvancedMarkerElement({
        map: mapRef.current!,
        position: { lat: Number(hospital.latitude), lng: Number(hospital.longitude) },
        title: hospital.hospitalName,
        content: markerContent,
      });

      marker.addListener("click", () => {
        setSelectedHospital(hospital);
        mapRef.current?.panTo({ lat: Number(hospital.latitude), lng: Number(hospital.longitude) });
        mapRef.current?.setZoom(14);
      });

      markersRef.current.push(marker);
    });

    // Fit bounds to show all markers
    if (hospitalList.length > 0 && hospitalList.some((h: any) => h.latitude && h.longitude)) {
      const bounds = new google.maps.LatLngBounds();
      hospitalList.forEach((h: any) => {
        if (h.latitude && h.longitude) {
          bounds.extend({ lat: Number(h.latitude), lng: Number(h.longitude) });
        }
      });
      mapRef.current?.fitBounds(bounds, 50);
    }
  }, []);

  const handleMapReady = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
    setMapReady(true);
  }, []);

  // Update markers when data or filters change
  useEffect(() => {
    if (mapReady && filteredHospitals.length > 0) {
      addMarkers(filteredHospitals);
    }
  }, [mapReady, filteredHospitals, addMarkers]);

  const focusHospital = (hospital: any) => {
    setSelectedHospital(hospital);
    if (mapRef.current && hospital.latitude && hospital.longitude) {
      mapRef.current.panTo({ lat: Number(hospital.latitude), lng: Number(hospital.longitude) });
      mapRef.current.setZoom(15);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="mr-1">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <Building2 className="h-6 w-6 text-red-500" />
            <h1 className="text-xl font-bold">Hospital Directory</h1>
            {hospitals && (
              <Badge variant="secondary" className="ml-2">{hospitals.length} hospitals</Badge>
            )}
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Panel - Hospital List */}
        <div className="w-[400px] border-r border-border/50 flex flex-col bg-background">
          {/* Search & Filters */}
          <div className="p-4 border-b border-border/50 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search hospitals by name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <ScrollArea className="w-full">
              <div className="flex gap-1.5 pb-1">
                <Button
                  variant={selectedCity === null ? "default" : "outline"}
                  size="sm"
                  className="text-xs h-7 shrink-0"
                  onClick={() => setSelectedCity(null)}
                >
                  All
                </Button>
                {cities.map((city: string) => (
                  <Button
                    key={city}
                    variant={selectedCity === city ? "default" : "outline"}
                    size="sm"
                    className="text-xs h-7 shrink-0"
                    onClick={() => setSelectedCity(city === selectedCity ? null : city)}
                  >
                    {city}
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Hospital List */}
          <ScrollArea className="flex-1">
            <div className="p-3 space-y-2">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full" />
                </div>
              ) : filteredHospitals.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Building2 className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No hospitals found</p>
                </div>
              ) : (
                filteredHospitals.map((hospital: any) => (
                  <Card
                    key={hospital.id}
                    className={`p-3 cursor-pointer transition-all hover:shadow-md ${
                      selectedHospital?.id === hospital.id ? "ring-2 ring-red-500 bg-red-50/50 dark:bg-red-950/20" : ""
                    }`}
                    onClick={() => focusHospital(hospital)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(hospital.emergencyStatus)} shrink-0`} />
                          <h3 className="font-semibold text-sm truncate">{hospital.hospitalName}</h3>
                        </div>
                        <div className="mt-1.5 space-y-1">
                          {hospital.city && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">{hospital.address || hospital.city}</span>
                            </p>
                          )}
                          {hospital.phone && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <Phone className="h-3 w-3 shrink-0" />
                              {hospital.phone}
                            </p>
                          )}
                          {hospital.bloodBankHours && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3 shrink-0" />
                              {hospital.bloodBankHours}
                            </p>
                          )}
                        </div>
                      </div>
                      {getStatusBadge(hospital.emergencyStatus)}
                    </div>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel - Map (60%+ of screen) */}
        <div className="flex-1 relative">
          <MapView
            className="w-full h-full"
            initialCenter={{ lat: 41.3275, lng: 19.8187 }}
            initialZoom={7}
            onMapReady={handleMapReady}
          />

          {/* Selected Hospital Info Overlay */}
          {selectedHospital && (
            <div className="absolute bottom-6 left-6 right-6 max-w-lg">
              <Card className="p-4 bg-background/95 backdrop-blur-xl shadow-2xl border-border/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusBadge(selectedHospital.emergencyStatus)}
                      <span className="text-xs text-muted-foreground">{selectedHospital.city}</span>
                    </div>
                    <h3 className="font-bold text-lg leading-tight">{selectedHospital.hospitalName}</h3>
                    {selectedHospital.address && (
                      <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {selectedHospital.address}
                      </p>
                    )}
                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                      {selectedHospital.phone && (
                        <a href={`tel:${selectedHospital.phone}`} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          {selectedHospital.phone}
                        </a>
                      )}
                      {selectedHospital.bloodBankHours && (
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {selectedHospital.bloodBankHours}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white text-xs">
                        <Navigation className="h-3 w-3 mr-1" />
                        Get Directions
                      </Button>
                      <a href={`tel:${selectedHospital.phone}`}>
                        <Button size="sm" variant="outline" className="text-xs">
                          <Phone className="h-3 w-3 mr-1" />
                          Call
                        </Button>
                      </a>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedHospital(null)}
                    className="text-muted-foreground shrink-0"
                  >
                    ✕
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Legend */}
          <div className="absolute top-4 right-4">
            <Card className="p-3 bg-background/90 backdrop-blur-sm shadow-lg">
              <p className="text-xs font-semibold mb-2">Status Legend</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span>Normal</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span>Busy</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span>Critical</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
