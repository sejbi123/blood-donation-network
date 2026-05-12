import { decimal, int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json, index } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }).unique(),
  phone: varchar("phone", { length: 20 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["donor", "hospital", "patient", "admin"]).notNull(),
  isVerified: boolean("isVerified").default(false),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Donor profile information with full health profile
 */
export const donors = mysqlTable("donors", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  bloodGroup: mysqlEnum("bloodGroup", ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).notNull(),
  isAvailable: boolean("isAvailable").default(true),
  lastDonationDate: timestamp("lastDonationDate"),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  city: varchar("city", { length: 100 }),
  address: text("address"),
  totalDonations: int("totalDonations").default(0),
  // Health profile fields
  age: int("age"),
  weight: decimal("weight", { precision: 5, scale: 2 }),
  height: decimal("height", { precision: 5, scale: 2 }),
  gender: mysqlEnum("gender", ["male", "female", "other"]),
  hemoglobinLevel: decimal("hemoglobinLevel", { precision: 4, scale: 1 }),
  bloodPressureSystolic: int("bloodPressureSystolic"),
  bloodPressureDiastolic: int("bloodPressureDiastolic"),
  hasDiabetes: boolean("hasDiabetes").default(false),
  hasHeartDisease: boolean("hasHeartDisease").default(false),
  hasHIV: boolean("hasHIV").default(false),
  hasHepatitis: boolean("hasHepatitis").default(false),
  hasMalaria: boolean("hasMalaria").default(false),
  recentSurgery: boolean("recentSurgery").default(false),
  recentTattoo: boolean("recentTattoo").default(false),
  currentMedications: text("currentMedications"),
  smokingStatus: mysqlEnum("smokingStatus", ["never", "former", "current"]),
  alcoholUse: mysqlEnum("alcoholUse", ["none", "occasional", "regular"]),
  pregnancyStatus: mysqlEnum("pregnancyStatus", ["notApplicable", "notPregnant", "pregnant", "recentlyPregnant"]),
  // Doctor verdict fields
  donorEligibilityStatus: mysqlEnum("donorEligibilityStatus", ["eligible", "ineligible", "pendingReview"]).default("pendingReview"),
  doctorVerdict: text("doctorVerdict"),
  doctorVerdictAt: timestamp("doctorVerdictAt"),
  doctorId: int("doctorId"),
  // Legacy field kept for backward compat
  medicalEligibility: json("medicalEligibility"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("donor_userId_idx").on(table.userId),
}));

export type Donor = typeof donors.$inferSelect;
export type InsertDonor = typeof donors.$inferInsert;

/**
 * Hospital information with enhanced fields
 */
export const hospitals = mysqlTable("hospitals", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  hospitalName: varchar("hospitalName", { length: 255 }).notNull(),
  address: text("address"),
  city: varchar("city", { length: 100 }),
  phone: varchar("phone", { length: 30 }),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  contactPerson: varchar("contactPerson", { length: 255 }),
  emergencyHotline: varchar("emergencyHotline", { length: 20 }),
  bloodBankHours: varchar("bloodBankHours", { length: 100 }),
  emergencyStatus: mysqlEnum("emergencyStatus", ["normal", "busy", "critical"]).default("normal"),
  isApproved: boolean("isApproved").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("hospital_userId_idx").on(table.userId),
}));

export type Hospital = typeof hospitals.$inferSelect;
export type InsertHospital = typeof hospitals.$inferInsert;

/**
 * Patient information
 */
export const patients = mysqlTable("patients", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  bloodGroup: mysqlEnum("bloodGroup", ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).notNull(),
  medicalHistory: text("medicalHistory"),
  allergies: text("allergies"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("patient_userId_idx").on(table.userId),
}));

export type Patient = typeof patients.$inferSelect;
export type InsertPatient = typeof patients.$inferInsert;

/**
 * Emergency blood requests
 */
export const emergencyRequests = mysqlTable("emergencyRequests", {
  id: int("id").autoincrement().primaryKey(),
  patientId: int("patientId").notNull(),
  hospitalId: int("hospitalId").notNull(),
  bloodGroup: mysqlEnum("bloodGroup", ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).notNull(),
  unitsNeeded: int("unitsNeeded").notNull(),
  urgencyLevel: mysqlEnum("urgencyLevel", ["low", "medium", "high", "critical"]).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "in_progress", "completed", "cancelled"]).default("pending"),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  patientIdIdx: index("emergency_patientId_idx").on(table.patientId),
  hospitalIdIdx: index("emergency_hospitalId_idx").on(table.hospitalId),
}));

export type EmergencyRequest = typeof emergencyRequests.$inferSelect;
export type InsertEmergencyRequest = typeof emergencyRequests.$inferInsert;

/**
 * Donation records
 */
export const donations = mysqlTable("donations", {
  id: int("id").autoincrement().primaryKey(),
  donorId: int("donorId").notNull(),
  emergencyRequestId: int("emergencyRequestId"),
  hospitalId: int("hospitalId").notNull(),
  bloodGroup: mysqlEnum("bloodGroup", ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).notNull(),
  unitsCollected: int("unitsCollected").notNull(),
  status: mysqlEnum("status", ["scheduled", "completed", "cancelled"]).default("scheduled"),
  donationDate: timestamp("donationDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  donorIdIdx: index("donation_donorId_idx").on(table.donorId),
  hospitalIdIdx: index("donation_hospitalId_idx").on(table.hospitalId),
}));

export type Donation = typeof donations.$inferSelect;
export type InsertDonation = typeof donations.$inferInsert;

/**
 * Blood inventory for hospitals
 */
export const bloodInventory = mysqlTable("bloodInventory", {
  id: int("id").autoincrement().primaryKey(),
  hospitalId: int("hospitalId").notNull(),
  bloodGroup: mysqlEnum("bloodGroup", ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).notNull(),
  unitsAvailable: int("unitsAvailable").default(0),
  unitsMinimum: int("unitsMinimum").default(5),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  hospitalIdIdx: index("inventory_hospitalId_idx").on(table.hospitalId),
}));

export type BloodInventory = typeof bloodInventory.$inferSelect;
export type InsertBloodInventory = typeof bloodInventory.$inferInsert;

/**
 * Notifications for users
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message"),
  type: mysqlEnum("type", ["emergency", "donation", "verdict", "system"]).notNull(),
  isRead: boolean("isRead").default(false),
  actionUrl: varchar("actionUrl", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("notification_userId_idx").on(table.userId),
}));

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Admin activity logs
 */
export const adminLogs = mysqlTable("adminLogs", {
  id: int("id").autoincrement().primaryKey(),
  adminId: int("adminId").notNull(),
  action: varchar("action", { length: 255 }).notNull(),
  targetType: varchar("targetType", { length: 100 }),
  targetId: int("targetId"),
  details: text("details"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  adminIdIdx: index("log_adminId_idx").on(table.adminId),
}));

export type AdminLog = typeof adminLogs.$inferSelect;
export type InsertAdminLog = typeof adminLogs.$inferInsert;

/**
 * Messages between users
 */
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  senderId: int("senderId").notNull(),
  recipientId: int("recipientId").notNull(),
  content: text("content").notNull(),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  senderIdIdx: index("message_senderId_idx").on(table.senderId),
  recipientIdIdx: index("message_recipientId_idx").on(table.recipientId),
}));

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

/**
 * Reports and analytics data
 */
export const reports = mysqlTable("reports", {
  id: int("id").autoincrement().primaryKey(),
  reportType: varchar("reportType", { length: 100 }).notNull(),
  generatedBy: int("generatedBy").notNull(),
  data: json("data"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  generatedByIdx: index("report_generatedBy_idx").on(table.generatedBy),
}));

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;
