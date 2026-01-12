import z from "zod";
export const PaymentSchema = z.object({
  cardNumber: z.string().min(16),
  cardHolder: z.string().min(2),
  expiry: z.string().min(4),
  cvv: z.string().min(3),
  billingName: z.string().min(2),
  memberId: z.string().optional(),
  refMemberId: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(6),
});

export type PaymentFormType = z.infer<typeof PaymentSchema>;
