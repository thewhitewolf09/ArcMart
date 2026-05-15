import { z } from 'zod'

const phoneRegex = /^[6-9]\d{9}$/

export const homeownerSchema = z.object({
  type: z.literal('homeowner'),
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit Indian mobile number'),
  city: z.string().min(1, 'Please select your city'),
  plotSize: z.string().min(1, 'Please select a plot size'),
  projectType: z.string().min(1, 'Please select a project type'),
  budget: z.string().min(1, 'Please select your expected budget'),
  timeline: z.string().min(1, 'Please select your timeline'),
})

export const supplierSchema = z.object({
  type: z.literal('supplier'),
  businessName: z.string().min(2, 'Please enter your business name'),
  ownerName: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit mobile number'),
  city: z.string().min(1, 'Please select your city'),
  categories: z.array(z.string()).min(1, 'Please select at least one category'),
  gstNumber: z.string().optional(),
  yearsInBusiness: z.string().min(1, 'Please select years in business'),
})

export const serviceProviderSchema = z.object({
  type: z.literal('service_provider'),
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit mobile number'),
  trade: z.string().min(1, 'Please select your trade'),
  city: z.string().min(1, 'Please select your city'),
  locality: z.string().min(2, 'Please enter your area / locality'),
  experience: z.string().min(1, 'Please select your experience'),
  language: z.enum(['Hindi', 'English', 'Both'], {
    required_error: 'Please select a language preference',
  }),
  whatsapp: z.boolean().default(true),
})

export const contractorSchema = z.object({
  type: z.literal('contractor'),
  companyName: z.string().min(2, 'Please enter your company name'),
  contactName: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit mobile number'),
  city: z.string().min(1, 'Please select your city'),
  specialty: z.enum(['Civil', 'Interior', 'Both'], {
    required_error: 'Please select a specialty',
  }),
  teamSize: z.string().min(1, 'Please select your team size'),
  avgProjectSize: z.string().min(1, 'Please select average project size'),
})

export const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  type: z.enum(['Homeowner', 'Supplier', 'Professional', 'Press', 'Other']),
  message: z.string().min(20, 'Please write at least 20 characters'),
})

export type HomeownerFormData = z.infer<typeof homeownerSchema>
export type SupplierFormData = z.infer<typeof supplierSchema>
export type ServiceProviderFormData = z.infer<typeof serviceProviderSchema>
export type ContractorFormData = z.infer<typeof contractorSchema>
export type ContactFormData = z.infer<typeof contactSchema>

export type WaitlistFormData =
  | HomeownerFormData
  | SupplierFormData
  | ServiceProviderFormData
  | ContractorFormData
