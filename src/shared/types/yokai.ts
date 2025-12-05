import { z } from 'zod';

// Define threat levels
export const ThreatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);
export type ThreatLevel = z.infer<typeof ThreatLevelSchema>;

// Define status types
export const StatusSchema = z.enum(['Active', 'Captured', 'Escaped']);
export type Status = z.infer<typeof StatusSchema>;

// Define the main yokai schema
export const YokaiSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  threatLevel: ThreatLevelSchema,
  location: z.string().min(1).max(200),
  status: StatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type Yokai = z.infer<typeof YokaiSchema>;

// Define schema for creating a yokai (without ID and timestamps)
export const CreateYokaiSchema = z.object({
  name: z.string().min(1).max(100),
  threatLevel: ThreatLevelSchema,
  location: z.string().min(1).max(200),
  status: StatusSchema,
});

export type CreateYokai = z.infer<typeof CreateYokaiSchema>;

// Define schema for updating a yokai
export const UpdateYokaiSchema = z.object({
  id: z.string().uuid(),
  status: StatusSchema.optional(),
  threatLevel: ThreatLevelSchema.optional(),
});

export type UpdateYokai = z.infer<typeof UpdateYokaiSchema>;