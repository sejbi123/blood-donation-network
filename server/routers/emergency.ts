import { z } from "zod";
import { protectedProcedure, patientProcedure, hospitalProcedure, router } from "../_core/trpc";
import * as db from "../db";
import { TRPCError } from "@trpc/server";

export const emergencyRouter = router({
  // Create emergency request (patients)
  create: patientProcedure
    .input(z.object({
      bloodGroup: z.enum(["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]),
      unitsNeeded: z.number().min(1).max(10),
      urgencyLevel: z.enum(["low", "medium", "high", "critical"]),
      hospitalId: z.number(),
      medicalNotes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const patient = await db.getPatientByUserId(ctx.user.id);
      if (!patient) throw new TRPCError({ code: "NOT_FOUND", message: "Patient profile not found" });

      return await db.createEmergencyRequest({
        patientId: patient.id,
        hospitalId: input.hospitalId,
        bloodGroup: input.bloodGroup,
        unitsNeeded: input.unitsNeeded,
        urgencyLevel: input.urgencyLevel,
        status: "pending",
      } as any);
    }),

  // Get hospital's emergency requests
  getHospitalRequests: hospitalProcedure.query(async ({ ctx }) => {
    const hospital = await db.getHospitalByUserId(ctx.user.id);
    if (!hospital) throw new TRPCError({ code: "NOT_FOUND" });
    return await db.getEmergencyRequestsByHospitalId(hospital.id);
  }),

  // Get all active emergency requests (for matching)
  getActive: protectedProcedure.query(async () => {
    return await db.getActiveEmergencyRequests();
  }),

  // Update emergency request status (hospitals)
  updateStatus: hospitalProcedure
    .input(z.object({
      requestId: z.number(),
      status: z.enum(["pending", "approved", "in_progress", "completed", "cancelled"]),
    }))
    .mutation(async ({ input }) => {
      // TODO: Implement status update
      return { success: true };
    }),
});
