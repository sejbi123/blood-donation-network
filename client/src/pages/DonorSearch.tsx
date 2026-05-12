import { Button } from "@/components/ui/button";
import { MapPin, Droplet, CheckCircle, Heart } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function DonorSearch() {
  const [, navigate] = useLocation();
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [radius, setRadius] = useState(5);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock donor data
  const allDonors = [
    {
      id: 1,
      name: "John Smith",
      bloodGroup: "O+",
      distance: 1.2,
      lastDonation: "2 months ago",
      isAvailable: true,
      totalDonations: 15,
      rating: 4.9,
    },
    {
      id: 2,
      name: "Sarah Johnson",
      bloodGroup: "O+",
      distance: 2.3,
      lastDonation: "1 month ago",
      isAvailable: true,
      totalDonations: 8,
      rating: 4.7,
    },
    {
      id: 3,
      name: "Michael Chen",
      bloodGroup: "O-",
      distance: 3.1,
      lastDonation: "3 weeks ago",
      isAvailable: false,
      totalDonations: 22,
      rating: 5.0,
    },
    {
      id: 4,
      name: "Emma Wilson",
      bloodGroup: "A+",
      distance: 1.8,
      lastDonation: "1 week ago",
      isAvailable: true,
      totalDonations: 12,
      rating: 4.8,
    },
    {
      id: 5,
      name: "David Brown",
      bloodGroup: "B+",
      distance: 4.2,
      lastDonation: "2 weeks ago",
      isAvailable: true,
      totalDonations: 18,
      rating: 4.6,
    },
    {
      id: 6,
      name: "Lisa Anderson",
      bloodGroup: "AB+",
      distance: 2.9,
      lastDonation: "1 month ago",
      isAvailable: true,
      totalDonations: 10,
      rating: 4.9,
    },
  ];

  const handleSearch = () => {
    const results = allDonors.filter(donor => {
      const matchesBloodGroup = donor.bloodGroup === bloodGroup;
      const matchesRadius = donor.distance <= radius;
      return matchesBloodGroup && matchesRadius;
    }).sort((a, b) => a.distance - b.distance);

    setSearchResults(results);
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="container py-12">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-8">
          ← Back to Home
        </Button>
        <h1 className="text-5xl font-bold mb-4">Find Donors</h1>
        <p className="text-xl text-muted-foreground">
          Search for available blood donors near you
        </p>
      </div>

      {/* Search Section */}
      <section className="container py-8">
        <div className="glassmorphism p-8 rounded-xl mb-8">
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {/* Blood Group */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Droplet className="w-4 h-4 text-red-600" />
                Blood Group
              </label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-600"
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

            {/* Radius */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                Search Radius: {radius} km
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={radius}
                onChange={(e) => setRadius(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <Button 
                onClick={handleSearch}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
              >
                Search Donors
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        {hasSearched && (
          <>
            <p className="text-sm text-muted-foreground mb-6">
              Found {searchResults.length} available donor{searchResults.length !== 1 ? "s" : ""} for {bloodGroup}
            </p>

            <div className="space-y-4">
              {searchResults.map(donor => (
                <div key={donor.id} className="glassmorphism p-6 rounded-xl hover:shadow-lg transition-all">
                  <div className="grid md:grid-cols-4 gap-6">
                    {/* Donor Info */}
                    <div className="md:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white text-2xl font-bold">
                          {donor.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-1">{donor.name}</h3>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="text-yellow-500">★ {donor.rating}</div>
                            <span className="text-sm text-muted-foreground">({donor.totalDonations} donations)</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Heart className="w-4 h-4" />
                            {donor.lastDonation}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Status & Distance */}
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span className="text-sm">{donor.distance} km away</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`w-4 h-4 ${donor.isAvailable ? 'text-green-600' : 'text-gray-400'}`} />
                        <span className={`text-sm font-semibold ${donor.isAvailable ? 'text-green-600' : 'text-gray-600'}`}>
                          {donor.isAvailable ? "Available" : "Not Available"}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 justify-center">
                      {donor.isAvailable && (
                        <>
                          <Button 
                            size="sm"
                            className="bg-gradient-to-r from-red-600 to-red-700"
                            onClick={() => navigate("/emergency-request")}
                          >
                            Request Donation
                          </Button>
                          <Button 
                            size="sm"
                            variant="outline"
                          >
                            Contact Donor
                          </Button>
                        </>
                      )}
                      {!donor.isAvailable && (
                        <Button 
                          size="sm"
                          variant="outline"
                          disabled
                        >
                          Unavailable
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {searchResults.length === 0 && (
                <div className="glassmorphism p-12 rounded-xl text-center">
                  <Droplet className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">
                    No available donors found for {bloodGroup} within {radius} km
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Try expanding your search radius or checking back later
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {!hasSearched && (
          <div className="glassmorphism p-12 rounded-xl text-center">
            <Droplet className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">
              Select a blood group and search radius to find available donors
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
