import { z } from "zod";

export const reportSchema = z.object({
  phone: z.string().min(6).max(20),
  category: z.string().min(1),
  description: z.string().min(10, "Mô tả ít nhất 10 ký tự").max(1000),
  lost_money: z.boolean().default(false),
});
export type ReportInput = z.infer<typeof reportSchema>;
