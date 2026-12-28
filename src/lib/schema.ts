import * as z from "zod";

const required = (field: string) => ({ required_error: `${field} is required`, invalid_type_error: `${field} is required` });

export const departmentSchema = z.object({
  code: z.string().trim().min(2, "Code must be at least 2 characters").max(50),
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(255),
  description: z.string().max(255).optional(),
});

export const subjectSchema = z.object({
  name: z.string().trim().min(3, "Subject name must be at least 3 characters").max(255),
  code: z.string().trim().min(3, "Subject code must be at least 3 characters").max(50),
  description: z.string().trim().min(5, "Description must be at least 5 characters").max(255),
  departmentId: z.coerce.number(required("Department")).min(1, "Department is required"),
});

const scheduleSchema = z
  .object({
    day: z.string().min(1, "Day is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
  })
  .refine((schedule) => schedule.startTime < schedule.endTime, {
    message: "The class must end after it starts",
    path: ["endTime"],
  });

export const classSchema = z.object({
  name: z.string().trim().min(2, "Class name must be at least 2 characters").max(50),
  description: z.string(required("Description")).trim().min(5, "Description must be at least 5 characters").max(2000),
  subjectId: z.coerce.number(required("Subject")).min(1, "Subject is required"),
  // Only admins choose it; for a teacher the API uses their own account.
  teacherId: z.string().optional(),
  capacity: z.coerce.number(required("Capacity")).int().min(1, "Capacity must be at least 1").max(1000),
  status: z.enum(["active", "inactive"]),
  bannerUrl: z.string().min(1, "Class banner is required"),
  bannerCldPubId: z.string().min(1, "Banner reference is required"),
  schedules: z.array(scheduleSchema),
});
