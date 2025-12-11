const missing = (name: string) => {
  console.warn(`[env] Missing ${name}. Some features may not work until it is set.`);
  return undefined;
};

export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? missing("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? missing("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? missing("SUPABASE_SERVICE_ROLE_KEY"),
  resendKey: process.env.RESEND_API_KEY ?? missing("RESEND_API_KEY"),
  bookingInbox: process.env.RESEND_BOOKING_INBOX ?? "hello@laundryshopname.com",
};
