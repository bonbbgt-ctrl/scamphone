import { z } from "zod";

export const commentSchema = z.object({
  phone: z.string().min(6).max(20),
  category: z.string().min(1).max(30),
  body: z
    .string()
    .trim()
    .min(3, "Bình luận ít nhất 3 ký tự")
    .max(500, "Tối đa 500 ký tự")
    .refine((v) => !/\d{9,}/.test(v.replace(/[\s.\-]/g, "")), "Không đăng số tài khoản, CCCD hay mã OTP"),
});
export const unlistSchema = z.object({
  phone: z.string().min(6).max(20),
  reason: z.string().trim().min(10, "Nêu lý do ít nhất 10 ký tự").max(1000),
});
