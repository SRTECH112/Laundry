import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(8, "Enter a valid phone"),
  address: z.string().min(5, "Address is required"),
  items: z.string().optional(),
  serviceType: z.enum(["wash-fold", "dry-clean", "iron-press"], {
    required_error: "Select a service",
  }),
  pickupDate: z.string().min(1, "Pickup date is required"),
  pickupTime: z.string().min(1, "Pickup time is required"),
  notes: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
