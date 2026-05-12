import { eq, and, desc, sql, or, count, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, donors, hospitals, patients, InsertDonor, InsertHospital, InsertPatient, Donor, Hospital, Patient, emergencyRequests, InsertEmergencyRequest, EmergencyRequest, donations, InsertDonation, Donation, bloodInventory, BloodInventory, InsertBloodInventory, notifications, InsertNotification, Notification, messages, InsertMessage, Message, adminLogs, InsertAdminLog } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── USER QUERIES ────────────────────────────────────────────────────────────

export async function upsertUser(user: Partial<InsertUser> & { openId: string; role: string }): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  if (!user.role) throw new Error("User role is required for upsert");

  const db = await getDb();
  if (!db) return;

  try {
    const values: any = { openId: user.openId, role: user.role };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "phone", "loginMethod"] as const;
    textFields.forEach(field => {
      const value = user[field];
      if (value !== undefined) {
        values[field] = value ?? null;
        updateSet[field] = value ?? null;
      }
    });

    const booleanFields = ["isVerified", "isActive"] as const;
    booleanFields.forEach(field => {
      const value = user[field];
      if (value !== undefined) {
        values[field] = value;
        updateSet[field] = value;
      }
    });

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (!values.lastSignedIn) values.lastSignedIn = new Date();
    if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();

    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllUsers(limit = 100, offset = 0) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(users).orderBy(desc(users.createdAt)).limit(limit).offset(offset);
}

export async function getUserCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(users);
  return result[0]?.count || 0;
}

export async function getUserCountByRole(role: string) {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(users).where(eq(users.role, role as any));
  return result[0]?.count || 0;
}

// ─── DONOR QUERIES ───────────────────────────────────────────────────────────

export async function createOrUpdateDonor(userId: number, donor: Partial<InsertDonor>): Promise<Donor | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const existing = await db.select().from(donors).where(eq(donors.userId, userId)).limit(1);
    if (existing.length > 0) {
      await db.update(donors).set(donor).where(eq(donors.userId, userId));
      const updated = await db.select().from(donors).where(eq(donors.userId, userId)).limit(1);
      return updated[0] || null;
    } else {
      await db.insert(donors).values({ ...donor, userId, bloodGroup: donor.bloodGroup || "O+" } as InsertDonor);
      const created = await db.select().from(donors).where(eq(donors.userId, userId)).limit(1);
      return created[0] || null;
    }
  } catch (error) {
    console.error("[Database] Failed to create/update donor:", error);
    return null;
  }
}

export async function getDonorByUserId(userId: number): Promise<Donor | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const result = await db.select().from(donors).where(eq(donors.userId, userId)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to get donor:", error);
    return null;
  }
}

export async function getAllDonors(limit = 500) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(donors).orderBy(desc(donors.totalDonations)).limit(limit);
}

export async function getAvailableDonors() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(donors).where(eq(donors.isAvailable, true));
}

export async function getDonorsByBloodGroup(bloodGroup: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(donors).where(and(eq(donors.bloodGroup, bloodGroup as any), eq(donors.isAvailable, true)));
}

export async function getDonorsForReview() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(donors).where(eq(donors.donorEligibilityStatus, "pendingReview"));
}

export async function updateDonorVerdict(donorId: number, verdict: { status: "eligible" | "ineligible"; doctorVerdict: string; doctorId: number }) {
  const db = await getDb();
  if (!db) return null;
  await db.update(donors).set({
    donorEligibilityStatus: verdict.status,
    doctorVerdict: verdict.doctorVerdict,
    doctorVerdictAt: new Date(),
    doctorId: verdict.doctorId,
  }).where(eq(donors.id, donorId));
  const updated = await db.select().from(donors).where(eq(donors.id, donorId)).limit(1);
  return updated[0] || null;
}

export async function getDonorCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(donors);
  return result[0]?.count || 0;
}

// ─── HOSPITAL QUERIES ────────────────────────────────────────────────────────

export async function createOrUpdateHospital(userId: number, hospital: Partial<InsertHospital>): Promise<Hospital | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const existing = await db.select().from(hospitals).where(eq(hospitals.userId, userId)).limit(1);
    if (existing.length > 0) {
      await db.update(hospitals).set(hospital).where(eq(hospitals.userId, userId));
      const updated = await db.select().from(hospitals).where(eq(hospitals.userId, userId)).limit(1);
      return updated[0] || null;
    } else {
      await db.insert(hospitals).values({ ...hospital, userId, hospitalName: hospital.hospitalName || "Hospital" } as InsertHospital);
      const created = await db.select().from(hospitals).where(eq(hospitals.userId, userId)).limit(1);
      return created[0] || null;
    }
  } catch (error) {
    console.error("[Database] Failed to create/update hospital:", error);
    return null;
  }
}

export async function getHospitalByUserId(userId: number): Promise<Hospital | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const result = await db.select().from(hospitals).where(eq(hospitals.userId, userId)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to get hospital:", error);
    return null;
  }
}

export async function getAllHospitals() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(hospitals).orderBy(hospitals.hospitalName);
}

export async function getApprovedHospitals() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(hospitals).where(eq(hospitals.isApproved, true)).orderBy(hospitals.hospitalName);
}

export async function getHospitalCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(hospitals);
  return result[0]?.count || 0;
}

export async function getHospitalById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(hospitals).where(eq(hospitals.id, id)).limit(1);
  return result[0] || null;
}

// ─── PATIENT QUERIES ─────────────────────────────────────────────────────────

export async function createOrUpdatePatient(userId: number, patient: Partial<InsertPatient>): Promise<Patient | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const existing = await db.select().from(patients).where(eq(patients.userId, userId)).limit(1);
    if (existing.length > 0) {
      await db.update(patients).set(patient).where(eq(patients.userId, userId));
      const updated = await db.select().from(patients).where(eq(patients.userId, userId)).limit(1);
      return updated[0] || null;
    } else {
      await db.insert(patients).values({ ...patient, userId, bloodGroup: patient.bloodGroup || "O+" } as InsertPatient);
      const created = await db.select().from(patients).where(eq(patients.userId, userId)).limit(1);
      return created[0] || null;
    }
  } catch (error) {
    console.error("[Database] Failed to create/update patient:", error);
    return null;
  }
}

export async function getPatientByUserId(userId: number): Promise<Patient | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const result = await db.select().from(patients).where(eq(patients.userId, userId)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to get patient:", error);
    return null;
  }
}

// ─── EMERGENCY REQUEST QUERIES ───────────────────────────────────────────────

export async function createEmergencyRequest(request: InsertEmergencyRequest): Promise<EmergencyRequest | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    await db.insert(emergencyRequests).values(request);
    const result = await db.select().from(emergencyRequests).orderBy(desc(emergencyRequests.id)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create emergency request:", error);
    return null;
  }
}

export async function getEmergencyRequestsByHospitalId(hospitalId: number): Promise<EmergencyRequest[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(emergencyRequests).where(eq(emergencyRequests.hospitalId, hospitalId)).orderBy(desc(emergencyRequests.createdAt));
}

export async function getActiveEmergencyRequests(): Promise<EmergencyRequest[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(emergencyRequests).where(
    or(eq(emergencyRequests.status, "pending"), eq(emergencyRequests.status, "approved"), eq(emergencyRequests.status, "in_progress"))
  ).orderBy(desc(emergencyRequests.createdAt));
}

export async function getAllEmergencyRequests(limit = 100): Promise<EmergencyRequest[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(emergencyRequests).orderBy(desc(emergencyRequests.createdAt)).limit(limit);
}

export async function getEmergencyRequestCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(emergencyRequests);
  return result[0]?.count || 0;
}

export async function updateEmergencyRequestStatus(id: number, status: string) {
  const db = await getDb();
  if (!db) return null;
  await db.update(emergencyRequests).set({ status: status as any }).where(eq(emergencyRequests.id, id));
  const result = await db.select().from(emergencyRequests).where(eq(emergencyRequests.id, id)).limit(1);
  return result[0] || null;
}

// ─── DONATION QUERIES ────────────────────────────────────────────────────────

export async function recordDonation(donation: InsertDonation): Promise<Donation | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    await db.insert(donations).values(donation);
    const result = await db.select().from(donations).orderBy(desc(donations.id)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to record donation:", error);
    return null;
  }
}

export async function getDonationsByDonorId(donorId: number): Promise<Donation[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(donations).where(eq(donations.donorId, donorId)).orderBy(desc(donations.createdAt));
}

export async function getDonationCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(donations);
  return result[0]?.count || 0;
}

export async function getAllDonations(limit = 100) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(donations).orderBy(desc(donations.donationDate)).limit(limit);
}

// ─── BLOOD INVENTORY QUERIES ─────────────────────────────────────────────────

export async function getBloodInventoryByHospital(hospitalId: number): Promise<BloodInventory[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(bloodInventory).where(eq(bloodInventory.hospitalId, hospitalId));
}

export async function getAllBloodInventory(): Promise<BloodInventory[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(bloodInventory);
}

export async function upsertBloodInventory(item: InsertBloodInventory) {
  const db = await getDb();
  if (!db) return null;
  const existing = await db.select().from(bloodInventory).where(
    and(eq(bloodInventory.hospitalId, item.hospitalId), eq(bloodInventory.bloodGroup, item.bloodGroup))
  ).limit(1);
  if (existing.length > 0) {
    await db.update(bloodInventory).set({ unitsAvailable: item.unitsAvailable }).where(eq(bloodInventory.id, existing[0].id));
  } else {
    await db.insert(bloodInventory).values(item);
  }
}

// ─── NOTIFICATION QUERIES ────────────────────────────────────────────────────

export async function createNotification(notification: InsertNotification) {
  const db = await getDb();
  if (!db) return null;
  await db.insert(notifications).values(notification);
}

export async function getNotificationsByUserId(userId: number, limit = 50): Promise<Notification[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt)).limit(limit);
}

export async function getUnreadNotificationCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(notifications).where(
    and(eq(notifications.userId, userId), eq(notifications.isRead, false))
  );
  return result[0]?.count || 0;
}

export async function markNotificationRead(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, id));
}

export async function markAllNotificationsRead(userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(notifications).set({ isRead: true }).where(eq(notifications.userId, userId));
}

// ─── MESSAGE QUERIES ─────────────────────────────────────────────────────────

export async function createMessage(message: InsertMessage) {
  const db = await getDb();
  if (!db) return null;
  await db.insert(messages).values(message);
  const result = await db.select().from(messages).orderBy(desc(messages.id)).limit(1);
  return result[0] || null;
}

export async function getConversations(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(messages).where(
    or(eq(messages.senderId, userId), eq(messages.recipientId, userId))
  ).orderBy(desc(messages.createdAt)).limit(100);
}

export async function getMessagesBetweenUsers(userId1: number, userId2: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(messages).where(
    or(
      and(eq(messages.senderId, userId1), eq(messages.recipientId, userId2)),
      and(eq(messages.senderId, userId2), eq(messages.recipientId, userId1))
    )
  ).orderBy(messages.createdAt).limit(100);
}

// ─── ADMIN LOG QUERIES ───────────────────────────────────────────────────────

export async function createAdminLog(log: InsertAdminLog) {
  const db = await getDb();
  if (!db) return;
  await db.insert(adminLogs).values(log);
}

export async function getAdminLogs(limit = 50) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(adminLogs).orderBy(desc(adminLogs.createdAt)).limit(limit);
}

// ─── PLATFORM STATS ──────────────────────────────────────────────────────────

export async function getPlatformStats() {
  const db = await getDb();
  if (!db) return { totalUsers: 0, totalDonors: 0, totalHospitals: 0, totalPatients: 0, totalEmergencies: 0, totalDonations: 0 };

  const [userCount, donorCount, hospitalCount, patientCount, emergencyCount, donationCount] = await Promise.all([
    db.select({ count: count() }).from(users),
    db.select({ count: count() }).from(donors),
    db.select({ count: count() }).from(hospitals),
    db.select({ count: count() }).from(patients),
    db.select({ count: count() }).from(emergencyRequests),
    db.select({ count: count() }).from(donations),
  ]);

  return {
    totalUsers: userCount[0]?.count || 0,
    totalDonors: donorCount[0]?.count || 0,
    totalHospitals: hospitalCount[0]?.count || 0,
    totalPatients: patientCount[0]?.count || 0,
    totalEmergencies: emergencyCount[0]?.count || 0,
    totalDonations: donationCount[0]?.count || 0,
  };
}
