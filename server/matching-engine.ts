/**
 * Advanced AI Donor Matching Engine
 * Implements intelligent matching based on multiple factors
 */

interface Donor {
  id: number;
  bloodGroup: string;
  isAvailable: boolean;
  latitude: number;
  longitude: number;
  lastDonationDate: Date;
  reliabilityScore: number;
  responseRate: number;
  totalDonations: number;
}

interface EmergencyRequest {
  id: number;
  bloodGroup: string;
  urgency: "critical" | "high" | "medium";
  latitude: number;
  longitude: number;
  unitsNeeded: number;
}

interface MatchResult {
  donorId: number;
  matchScore: number;
  reason: string;
  estimatedArrivalTime: number; // in minutes
}

/**
 * Blood compatibility matrix
 * Determines which blood types can donate to which recipients
 */
const BLOOD_COMPATIBILITY: Record<string, string[]> = {
  "O+": ["O+", "O-"],
  "O-": ["O-"],
  "A+": ["O+", "O-", "A+", "A-"],
  "A-": ["O-", "A-"],
  "B+": ["O+", "O-", "B+", "B-"],
  "B-": ["O-", "B-"],
  "AB+": ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"],
  "AB-": ["O-", "A-", "B-", "AB-"],
};

/**
 * Calculate distance between two coordinates using Haversine formula
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Calculate days since last donation
 */
function daysSinceLastDonation(lastDonationDate: Date): number {
  const now = new Date();
  const diff = now.getTime() - lastDonationDate.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/**
 * Check if donor is eligible based on last donation date
 * Generally, donors can donate every 56 days (8 weeks)
 */
function isEligibleForDonation(lastDonationDate: Date): boolean {
  const daysSince = daysSinceLastDonation(lastDonationDate);
  return daysSince >= 56;
}

/**
 * Calculate blood compatibility score (0-100)
 */
function calculateBloodCompatibilityScore(donorBloodGroup: string, recipientBloodGroup: string): number {
  const compatible = BLOOD_COMPATIBILITY[recipientBloodGroup]?.includes(donorBloodGroup);
  if (!compatible) return 0;

  // Perfect match gets highest score
  if (donorBloodGroup === recipientBloodGroup) return 100;

  // Universal donor (O-) gets high score
  if (donorBloodGroup === "O-") return 95;

  // Other compatible types get medium-high score
  return 80;
}

/**
 * Calculate location proximity score (0-100)
 * Closer donors get higher scores
 */
function calculateProximityScore(distance: number): number {
  if (distance <= 1) return 100; // Within 1 km
  if (distance <= 2) return 90;
  if (distance <= 5) return 80;
  if (distance <= 10) return 60;
  if (distance <= 20) return 40;
  return 20;
}

/**
 * Calculate donor reliability score (0-100)
 * Based on response rate, reliability score, and total donations
 */
function calculateDonorReliabilityScore(donor: Donor): number {
  const responseRateScore = donor.responseRate * 0.4; // 40% weight
  const reliabilityScore = (donor.reliabilityScore / 5) * 100 * 0.4; // 40% weight
  const donationHistoryScore = Math.min((donor.totalDonations / 50) * 100, 100) * 0.2; // 20% weight

  return responseRateScore + reliabilityScore + donationHistoryScore;
}

/**
 * Calculate urgency multiplier
 * Critical emergencies get higher multipliers
 */
function getUrgencyMultiplier(urgency: "critical" | "high" | "medium"): number {
  switch (urgency) {
    case "critical":
      return 1.5;
    case "high":
      return 1.2;
    case "medium":
      return 1.0;
  }
}

/**
 * Estimate arrival time based on distance
 * Assumes average speed of 30 km/h in urban areas
 */
function estimateArrivalTime(distance: number): number {
  const baseSpeed = 30; // km/h
  const timeInHours = distance / baseSpeed;
  const timeInMinutes = Math.ceil(timeInHours * 60);
  return Math.max(timeInMinutes, 5); // Minimum 5 minutes
}

/**
 * Main matching function
 * Returns sorted list of matching donors with scores
 */
export function matchDonorsToEmergency(
  donors: Donor[],
  emergency: EmergencyRequest
): MatchResult[] {
  const matches: MatchResult[] = [];

  for (const donor of donors) {
    // Skip if donor is not available
    if (!donor.isAvailable) continue;

    // Check blood compatibility
    const bloodCompatScore = calculateBloodCompatibilityScore(donor.bloodGroup, emergency.bloodGroup);
    if (bloodCompatScore === 0) continue;

    // Check donation eligibility
    if (!isEligibleForDonation(donor.lastDonationDate)) continue;

    // Calculate individual scores
    const distance = calculateDistance(
      donor.latitude,
      donor.longitude,
      emergency.latitude,
      emergency.longitude
    );

    const proximityScore = calculateProximityScore(distance);
    const reliabilityScore = calculateDonorReliabilityScore(donor);
    const urgencyMultiplier = getUrgencyMultiplier(emergency.urgency);

    // Calculate weighted final score
    const finalScore =
      (bloodCompatScore * 0.35 + proximityScore * 0.35 + reliabilityScore * 0.3) * urgencyMultiplier;

    const arrivalTime = estimateArrivalTime(distance);

    matches.push({
      donorId: donor.id,
      matchScore: Math.round(finalScore),
      reason: `Blood compatible (${donor.bloodGroup}), ${distance.toFixed(1)}km away, ${arrivalTime}min ETA`,
      estimatedArrivalTime: arrivalTime,
    });
  }

  // Sort by match score descending
  return matches.sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Get top N matching donors
 */
export function getTopMatches(
  donors: Donor[],
  emergency: EmergencyRequest,
  limit: number = 5
): MatchResult[] {
  const allMatches = matchDonorsToEmergency(donors, emergency);
  return allMatches.slice(0, limit);
}

/**
 * Calculate emergency priority score
 * Used to prioritize which emergencies to handle first
 */
export function calculateEmergencyPriority(
  emergency: EmergencyRequest,
  timeElapsedMinutes: number
): number {
  let priorityScore = 0;

  // Urgency weight
  switch (emergency.urgency) {
    case "critical":
      priorityScore += 100;
      break;
    case "high":
      priorityScore += 70;
      break;
    case "medium":
      priorityScore += 40;
      break;
  }

  // Time weight - older requests get higher priority
  priorityScore += Math.min(timeElapsedMinutes * 0.5, 50);

  // Units needed weight
  priorityScore += Math.min(emergency.unitsNeeded * 10, 50);

  return priorityScore;
}
