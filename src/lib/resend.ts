import { Resend } from "resend";
import { env } from "./env";

export const resendClient = env.resendKey ? new Resend(env.resendKey) : null;

export const sendBookingEmail = async (payload: {
  name: string;
  phone: string;
  address: string;
  schedule: string;
  notes?: string;
}) => {
  if (!resendClient || !env.bookingInbox) {
    console.warn("Resend client not configured");
    return;
  }

  await resendClient.emails.send({
    from: "Laundry Shop Name <bookings@laundryshopname.com>",
    to: env.bookingInbox,
    subject: `New pickup booked by ${payload.name}`,
    html: `
      <h2>New Laundry Booking</h2>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Phone:</strong> ${payload.phone}</p>
      <p><strong>Address:</strong> ${payload.address}</p>
      <p><strong>Schedule:</strong> ${payload.schedule}</p>
      ${payload.notes ? `<p><strong>Notes:</strong> ${payload.notes}</p>` : ""}
    `,
  });
};
