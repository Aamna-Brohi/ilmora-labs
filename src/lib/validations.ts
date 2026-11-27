import { z } from "zod";

export const SERVICES = [
  "Academy Branding & Website Development",
  "Academy Digital Infrastructure Setup",
  "Academy Management Software",
  "Assessment & Examination Automation",
  "Custom Software Development",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  institution: z.string().trim().min(2, "Please enter your institution name.").max(150),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{6,19}$/, "Please enter a valid phone number."),
  service: z.enum(SERVICES, { errorMap: () => ({ message: "Please choose a service." }) }),
  message: z.string().trim().min(10, "Please write at least a short message (10+ characters).").max(2000),
  website: z.string().max(200).optional(), // honeypot: any value = bot (handled in route)
  startedAt: z.number().optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
