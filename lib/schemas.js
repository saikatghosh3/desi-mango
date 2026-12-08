import { z } from "zod";

// Phone schema for Bangladesh (11 digits, starts with 01)
const phoneSchema = z
  .string()
  .length(11, "ফোন নাম্বার ১১ ডিজিটের হতে হবে")
  .regex(/^01[3-9]\d{8}$/, "ফোন নাম্বারটি বৈধ নয় (বাংলাদেশের জন্য 01 দিয়ে শুরু হতে হবে)");

// Name schema: no numbers
const nameSchema = z
  .string()
  .min(2, "নাম অন্তত ২ অক্ষরের হতে হবে")
  .max(50, "নাম ৫০ অক্ষরের বেশি হতে পারবে না")
  .regex(/^[^\d]+$/, "নামে নাম্বার থাকা যাবে না");

// Address schema: allow numbers (for road numbers), but valid characters
const addressSchema = z
  .string()
  .min(4, "ঠিকানা অন্তত ৪ অক্ষরের হতে হবে")
  .max(200, "ঠিকানা ২০০ অক্ষরের বেশি হতে পারবে না")
  .regex(/^[a-zA-Z0-9\s,.-]+$/, "ঠিকানায় শুধু অক্ষর, সংখ্যা, স্পেস, কমা, ডট এবং ড্যাশ থাকতে পারে");

// Email schema: optional, but must be a valid address when provided
const emailSchema = z
  .string()
  .trim()
  .max(120, "ইমেইল ১২০ অক্ষরের বেশি হতে পারবে না")
  .email("সঠিক ইমেইল ঠিকানা দিন")
  .optional()
  .or(z.literal(""));

// Product schema
const productSchema = z.object({
  _id: z.string(),
  name: z.string(),
  price: z.number().positive(),
  quantity: z.number().int().min(1),
  image: z
    .string()
    .optional()
    .refine((v) => !v || v.startsWith("/") || /^https?:\/\//.test(v), "Invalid image"),
  description: z.string().optional(),
});

// Order schema
export const orderSchema = z.object({
  customer: z.object({
    name: nameSchema,
    phone: phoneSchema,
    email: emailSchema,
    address: addressSchema,
  }),
  products: z.array(productSchema).min(1, "অন্তত একটি পণ্য সিলেক্ট করুন"),
  total: z.number().min(0),
  shipping: z.number().min(0),
  shippingLocation: z.enum(["inside", "outside"]),
  couponCode: z.string().trim().max(30).optional().or(z.literal("")),
});

export const reviewSchema = z.object({
  name: nameSchema,
  phone: phoneSchema.optional().or(z.literal("")),
  rating: z.number().int().min(1).max(5),
  message: z.string().min(5, "????? ??????? ? ??????? ??? ???").max(500, "????? ???????? ??? ??????? ??? ?????"),
});

export const contactSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  message: z.string().min(5, "????? ??????? ? ??????? ??? ???").max(1000, "????? ???????? ???? ??????? ??? ?????"),
});

export { phoneSchema, nameSchema, addressSchema, emailSchema, productSchema };