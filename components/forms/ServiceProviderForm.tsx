'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { serviceProviderSchema, type ServiceProviderFormData } from '@/lib/validations'
import { FormInput, FormSelect } from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import SuccessState from './SuccessState'
import { CITIES, TRADES } from '@/lib/constants'
import { cn } from '@/lib/utils'

const EXPERIENCE_OPTIONS = [
  'Less than 1 yr',
  '1–3 yrs',
  '3–5 yrs',
  '5+ yrs',
]

interface ServiceProviderFormProps {
  theme?: 'light' | 'dark'
}

export default function ServiceProviderForm({ theme = 'light' }: ServiceProviderFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ServiceProviderFormData>({
    resolver: zodResolver(serviceProviderSchema),
    defaultValues: { type: 'service_provider', whatsapp: true },
  })

  const whatsapp = watch('whatsapp')

  const onSubmit = async (data: ServiceProviderFormData) => {
    setServerError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setSubmitted(true)
    } catch {
      setServerError('Something went wrong. Please try again.')
    }
  }

  if (submitted) return <SuccessState theme={theme} />

  const labelCls = theme === 'light' ? 'text-navy-mid' : 'text-brand-muted'
  const checkBorderCls = theme === 'light' ? 'border-light-border' : 'border-navy-light'

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input type="hidden" {...register('type')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Full Name"
          placeholder="Ramesh Kumar"
          theme={theme}
          required
          autoComplete="name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <FormInput
          label="Phone (Primary)"
          type="tel"
          placeholder="98XXXXXXXX"
          theme={theme}
          required
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="Your Trade"
          options={[...TRADES]}
          placeholder="Select your trade"
          theme={theme}
          required
          error={errors.trade?.message}
          {...register('trade')}
        />
        <FormSelect
          label="City"
          options={[...CITIES]}
          placeholder="Select city"
          theme={theme}
          required
          error={errors.city?.message}
          {...register('city')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Area / Locality"
          placeholder="Sector 62, Noida"
          theme={theme}
          required
          error={errors.locality?.message}
          {...register('locality')}
        />
        <FormSelect
          label="Years of Experience"
          options={EXPERIENCE_OPTIONS}
          placeholder="Select experience"
          theme={theme}
          required
          error={errors.experience?.message}
          {...register('experience')}
        />
      </div>

      <div>
        <p className={`text-xs font-semibold mb-2 ${labelCls}`}>
          Language Preference <span className="text-red-400">*</span>
        </p>
        <div className="flex gap-3">
          {(['Hindi', 'English', 'Both'] as const).map((lang) => (
            <label
              key={lang}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer text-sm font-medium transition-all duration-150',
                theme === 'light'
                  ? 'border-light-border text-brand-slate hover:border-navy-light'
                  : 'border-navy-light text-brand-muted hover:border-brand-slate'
              )}
            >
              <input
                type="radio"
                value={lang}
                className="sr-only"
                {...register('language')}
              />
              {lang}
            </label>
          ))}
        </div>
        {errors.language && (
          <p className="text-xs text-red-400 mt-1">{errors.language.message}</p>
        )}
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <div
          className={cn(
            'w-5 h-5 rounded border flex items-center justify-center transition-colors',
            checkBorderCls,
            whatsapp ? 'bg-navy-mid border-navy-mid' : ''
          )}
        >
          {whatsapp && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
              <path d="M1 4l2.5 2.5L9 1" stroke="#f4f5f7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <input type="checkbox" className="sr-only" {...register('whatsapp')} />
        </div>
        <span className={`text-sm font-medium ${theme === 'light' ? 'text-brand-slate' : 'text-brand-muted'}`}>
          Contact me on WhatsApp for job leads
        </span>
      </label>

      {serverError && <p className="text-xs text-red-400 text-center">{serverError}</p>}

      <Button type="submit" variant="primary" loading={isSubmitting} className="w-full">
        Get Jobs in My Area
      </Button>
    </form>
  )
}
