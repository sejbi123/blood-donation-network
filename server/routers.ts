import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure, adminProcedure, donorProcedure, hospitalProcedure, patientProcedure } from "./_core/trpc";
import * as db from "./db";
import { z } from "zod";
import { emergencyRouter } from "./routers/emergency";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── PUBLIC DATA (no auth required) ────────────────────────────────────────
  public: router({
    getHospitals: publicProcedure.query(async () => {
      return await db.getApprovedHospitals();
    }),

    getAllHospitals: publicProcedure.query(async () => {
      return await db.getAllHospitals();
    }),

    getHospitalById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getHospitalById(input.id);
      }),

    getAvailableDonors: publicProcedure.query(async () => {
      const donors = await db.getAvailableDonors();
      // Return limited info for public view
      return donors.map(d => ({
        id: d.id,
        bloodGroup: d.bloodGroup,
        city: d.city,
        latitude: d.latitude,
        longitude: d.longitude,
        isAvailable: d.isAvailable,
        totalDonations: d.totalDonations,
        donorEligibilityStatus: d.donorEligibilityStatus,
      }));
    }),

    getDonorsByBloodGroup: publicProcedure
      .input(z.object({ bloodGroup: z.string() }))
      .query(async ({ input }) => {
        const donors = await db.getDonorsByBloodGroup(input.bloodGroup);
        return donors.map(d => ({
          id: d.id,
          bloodGroup: d.bloodGroup,
          city: d.city,
          latitude: d.latitude,
          longitude: d.longitude,
          isAvailable: d.isAvailable,
          totalDonations: d.totalDonations,
        }));
      }),

    getActiveEmergencies: publicProcedure.query(async () => {
      return await db.getActiveEmergencyRequests();
    }),

    getAllEmergencies: publicProcedure.query(async () => {
      return await db.getAllEmergencyRequests(100);
    }),

    getPlatformStats: publicProcedure.query(async () => {
      return await db.getPlatformStats();
    }),

    getBloodInventory: publicProcedure.query(async () => {
      return await db.getAllBloodInventory();
    }),

    getDonations: publicProcedure.query(async () => {
      return await db.getAllDonations(100);
    }),

    getAllDonors: publicProcedure.query(async () => {
      const donors = await db.getAllDonors(500);
      return donors.map(d => ({
        id: d.id,
        bloodGroup: d.bloodGroup,
        city: d.city,
        latitude: d.latitude,
        longitude: d.longitude,
        isAvailable: d.isAvailable,
        totalDonations: d.totalDonations,
        donorEligibilityStatus: d.donorEligibilityStatus,
        lastDonationDate: d.lastDonationDate,
      }));
    }),
  }),

  // ─── DONOR PROCEDURES ──────────────────────────────────────────────────────
  donor: router({
    getProfile: donorProcedure.query(async ({ ctx }) => {
      return await db.getDonorByUserId(ctx.user.id);
    }),

    updateProfile: donorProcedure
      .input(z.object({
        bloodGroup: z.enum(["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).optional(),
        isAvailable: z.boolean().optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        city: z.string().optional(),
        address: z.string().optional(),
        age: z.number().optional(),
        weight: z.number().optional(),
        height: z.number().optional(),
        gender: z.enum(["male", "female", "other"]).optional(),
        hemoglobinLevel: z.number().optional(),
        bloodPressureSystolic: z.number().optional(),
        bloodPressureDiastolic: z.number().optional(),
        hasDiabetes: z.boolean().optional(),
        hasHeartDisease: z.boolean().optional(),
        hasHIV: z.boolean().optional(),
        hasHepatitis: z.boolean().optional(),
        hasMalaria: z.boolean().optional(),
        recentSurgery: z.boolean().optional(),
        recentTattoo: z.boolean().optional(),
        currentMedications: z.string().optional(),
        smokingStatus: z.enum(["never", "former", "current"]).optional(),
        alcoholUse: z.enum(["none", "occasional", "regular"]).optional(),
        pregnancyStatus: z.enum(["notApplicable", "notPregnant", "pregnant", "recentlyPregnant"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.createOrUpdateDonor(ctx.user.id, input as any);
      }),

    toggleAvailability: donorProcedure
      .input(z.object({ isAvailable: z.boolean() }))
      .mutation(async ({ ctx, input }) => {
        return await db.createOrUpdateDonor(ctx.user.id, { isAvailable: input.isAvailable } as any);
      }),

    getDonationHistory: donorProcedure.query(async ({ ctx }) => {
      const donor = await db.getDonorByUserId(ctx.user.id);
      if (!donor) return [];
      return await db.getDonationsByDonorId(donor.id);
    }),
  }),

  // ─── HOSPITAL PROCEDURES ───────────────────────────────────────────────────
  hospital: router({
    getProfile: hospitalProcedure.query(async ({ ctx }) => {
      return await db.getHospitalByUserId(ctx.user.id);
    }),

    updateProfile: hospitalProcedure
      .input(z.object({
        hospitalName: z.string().optional(),
        address: z.string().optional(),
        city: z.string().optional(),
        phone: z.string().optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        contactPerson: z.string().optional(),
        emergencyHotline: z.string().optional(),
        bloodBankHours: z.string().optional(),
        emergencyStatus: z.enum(["normal", "busy", "critical"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.createOrUpdateHospital(ctx.user.id, input as any);
      }),

    getBloodInventory: hospitalProcedure.query(async ({ ctx }) => {
      const hospital = await db.getHospitalByUserId(ctx.user.id);
      if (!hospital) return [];
      return await db.getBloodInventoryByHospital(hospital.id);
    }),

    updateInventory: hospitalProcedure
      .input(z.object({
        bloodGroup: z.enum(["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]),
        unitsAvailable: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const hospital = await db.getHospitalByUserId(ctx.user.id);
        if (!hospital) throw new TRPCError({ code: "NOT_FOUND" });
        await db.upsertBloodInventory({ hospitalId: hospital.id, bloodGroup: input.bloodGroup, unitsAvailable: input.unitsAvailable });
        return { success: true };
      }),

    getEmergencyRequests: hospitalProcedure.query(async ({ ctx }) => {
      const hospital = await db.getHospitalByUserId(ctx.user.id);
      if (!hospital) return [];
      return await db.getEmergencyRequestsByHospitalId(hospital.id);
    }),

    getDonorsForReview: hospitalProcedure.query(async () => {
      return await db.getDonorsForReview();
    }),

    submitVerdict: hospitalProcedure
      .input(z.object({
        donorId: z.number(),
        status: z.enum(["eligible", "ineligible"]),
        doctorVerdict: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.updateDonorVerdict(input.donorId, {
          status: input.status,
          doctorVerdict: input.doctorVerdict,
          doctorId: ctx.user.id,
        });
      }),
  }),

  // ─── PATIENT PROCEDURES ────────────────────────────────────────────────────
  patient: router({
    getProfile: patientProcedure.query(async ({ ctx }) => {
      return await db.getPatientByUserId(ctx.user.id);
    }),

    updateProfile: patientProcedure
      .input(z.object({
        bloodGroup: z.enum(["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]).optional(),
        medicalHistory: z.string().optional(),
        allergies: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.createOrUpdatePatient(ctx.user.id, input as any);
      }),

    getMyRequests: patientProcedure.query(async ({ ctx }) => {
      const patient = await db.getPatientByUserId(ctx.user.id);
      if (!patient) return [];
      // Get all emergency requests for this patient
      const allRequests = await db.getAllEmergencyRequests(200);
      return allRequests.filter(r => r.patientId === patient.id);
    }),
  }),

  // ─── ADMIN PROCEDURES ──────────────────────────────────────────────────────
  admin: router({
    getStats: adminProcedure.query(async () => {
      return await db.getPlatformStats();
    }),

    getAllUsers: adminProcedure
      .input(z.object({ limit: z.number().optional(), offset: z.number().optional() }).optional())
      .query(async ({ input }) => {
        return await db.getAllUsers(input?.limit || 100, input?.offset || 0);
      }),

    getAllHospitals: adminProcedure.query(async () => {
      return await db.getAllHospitals();
    }),

    getAllDonors: adminProcedure.query(async () => {
      return await db.getAllDonors(500);
    }),

    getAllEmergencies: adminProcedure.query(async () => {
      return await db.getAllEmergencyRequests(200);
    }),

    getAdminLogs: adminProcedure.query(async () => {
      return await db.getAdminLogs(50);
    }),

    approveHospital: adminProcedure
      .input(z.object({ hospitalId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const hospital = await db.getHospitalById(input.hospitalId);
        if (!hospital) throw new TRPCError({ code: "NOT_FOUND" });
        // Would update hospital approval status
        await db.createAdminLog({
          adminId: ctx.user.id,
          action: "approve_hospital",
          targetType: "hospital",
          targetId: input.hospitalId,
          details: `Approved hospital: ${hospital.hospitalName}`,
        });
        return { success: true };
      }),

    updateEmergencyStatus: adminProcedure
      .input(z.object({ id: z.number(), status: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const result = await db.updateEmergencyRequestStatus(input.id, input.status);
        await db.createAdminLog({
          adminId: ctx.user.id,
          action: "update_emergency_status",
          targetType: "emergency",
          targetId: input.id,
          details: `Updated status to: ${input.status}`,
        });
        return result;
      }),
  }),

  // ─── NOTIFICATION PROCEDURES ───────────────────────────────────────────────
  notifications: router({
    getAll: protectedProcedure.query(async ({ ctx }) => {
      return await db.getNotificationsByUserId(ctx.user.id);
    }),

    getUnreadCount: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUnreadNotificationCount(ctx.user.id);
    }),

    markRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.markNotificationRead(input.id);
        return { success: true };
      }),

    markAllRead: protectedProcedure.mutation(async ({ ctx }) => {
      await db.markAllNotificationsRead(ctx.user.id);
      return { success: true };
    }),
  }),

  // ─── MESSAGING PROCEDURES ─────────────────────────────────────────────────
  messages: router({
    getConversations: protectedProcedure.query(async ({ ctx }) => {
      return await db.getConversations(ctx.user.id);
    }),

    getMessages: protectedProcedure
      .input(z.object({ otherUserId: z.number() }))
      .query(async ({ ctx, input }) => {
        return await db.getMessagesBetweenUsers(ctx.user.id, input.otherUserId);
      }),

    send: protectedProcedure
      .input(z.object({ recipientId: z.number(), content: z.string() }))
      .mutation(async ({ ctx, input }) => {
        return await db.createMessage({
          senderId: ctx.user.id,
          recipientId: input.recipientId,
          content: input.content,
        });
      }),
  }),

  // Emergency procedures
  emergency: emergencyRouter,
});

export type AppRouter = typeof appRouter;
