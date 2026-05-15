'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { FormInput, FormSelect, FormTextarea } from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Mail, MapPin, Instagram, Linkedin } from 'lucide-react'

const ENQUIRY_TYPES = ['Homeowner', 'Supplier', 'Professional', 'Press', 'Other'] as const

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((r) => setTimeout(r, 800))
    console.log('Contact form:', data)
    setSubmitted(true)
  }

  return (
    <div className="bg-off-white min-h-screen">
      <section className="bg-navy-deep pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label mb-4">Contact</p>
          <h1
            className="font-heading font-bold text-off-white"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            Get in touch
          </h1>
          <p className="mt-3 text-brand-muted">
            Questions, partnerships, press enquiries — we&#39;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-light-border p-7 sm:p-9">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-navy-deep/6 flex items-center justify-center mx-auto mb-5">
                    <Mail size={24} className="text-navy-mid" />
                  </div>
                  <h2 className="font-heading font-bold text-navy-deep text-xl mb-2">Message received!</h2>
                  <p className="text-brand-slate text-sm">
                    We&#39;ll get back to you within 1–2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                      label="Your Name"
                      placeholder="Priya Mehta"
                      theme="light"
                      required
                      error={errors.name?.message}
                      {...register('name')}
                    />
                    <FormInput
                      label="Email"
                      type="email"
                      placeholder="priya@email.com"
                      theme="light"
                      required
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>
                  <FormSelect
                    label="I am a…"
                    options={[...ENQUIRY_TYPES]}
                    placeholder="Select your role"
                    theme="light"
                    required
                    error={errors.type?.message}
                    {...register('type')}
                  />
                  <FormTextarea
                    label="Message"
                    placeholder="Tell us what you need help with…"
                    theme="light"
                    required
                    error={errors.message?.message}
                    {...register('message')}
                  />
                  <Button type="submit" variant="outline-dark" loading={isSubmitting} className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-light-border p-6">
              <h3 className="font-heading font-semibold text-navy-deep text-base mb-4">Contact Details</h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@arcmart.in"
                  className="flex items-center gap-3 text-sm text-brand-slate hover:text-navy-mid transition-colors"
                >
                  <Mail size={16} className="text-brand-muted shrink-0" />
                  hello@arcmart.in
                </a>
                <div className="flex items-start gap-3 text-sm text-brand-slate">
                  <MapPin size={16} className="text-brand-muted shrink-0 mt-0.5" />
                  <span>
                    WeWork, Sector 135,<br />
                    Noida, Uttar Pradesh 201304
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-light-border p-6">
              <h3 className="font-heading font-semibold text-navy-deep text-base mb-4">Follow Us</h3>
              <div className="space-y-3">
                {[
                  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/arcmart_in', handle: '@arcmart_in' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/arcmart', handle: 'ArcMart' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-brand-slate hover:text-navy-mid transition-colors"
                  >
                    <s.icon size={16} className="text-brand-muted shrink-0" />
                    {s.handle}
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-navy-deep rounded-2xl border border-navy-light p-6">
              <p className="text-sm font-semibold text-off-white mb-1">Press & media</p>
              <p className="text-xs text-brand-muted leading-relaxed">
                For press coverage, interviews or media partnerships, please email{' '}
                <a href="mailto:press@arcmart.in" className="text-off-white underline underline-offset-2">
                  press@arcmart.in
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
