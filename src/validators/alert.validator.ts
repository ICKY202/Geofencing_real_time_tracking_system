import { z } from "zod";

export const configureAlertSchema = z.object({
  geofence_id: z.string().trim().min(1, "Geofence ID is required"),

  vehicle_id: z.string().trim().min(1).optional(),

  event_type: z.enum(["entry", "exit", "both"]),
});

export const getAlertsQuerySchema = z.object({
  geofence_id: z.string().trim().min(1).optional(),
  vehicle_id: z.string().trim().min(1).optional(),
});