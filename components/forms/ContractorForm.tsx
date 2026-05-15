'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contractorSchema, type ContractorFormData } from '@/lib/validations'
import { FormInput, FormSelect } from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import SuccessState from './SuccessState'
import { CITIES, TEAM_SIZES, AVG_PROJECT_SIZES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface ContractorFormProps {
  theme?: 'light' | 'dark'
}

export default function ContractorForm({ theme = 'light' }: ContractorFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContractorFormData>({
    resolver: zodResolver(contractorSchema),
    defaultValues: { type: 'contractor' },
  })

  const onSubmit = async (data: ContractorFormData) => {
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

  const specialtyOption = (label: string, value: 'Civil' | 'Interior' | 'Both') => {
    const base = 'flex-1 h-11 flex items-center justify-center text-sm font-medium border rounded-lg cursor-pointer transition-all duration-150'
    return (
      <label
        key={value}
        className={cn(
          base,
          theme === 'light'
            ? 'border-light-border text-brand-slate hover:border-navy-light'
            : 'border-navy-light text-brand-muted hover:border-brand-slate'
        )}
      >
        <input type="radio" value={value} className="sr-only" {...register('specialty')} />
        {label}
      </label>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input type="hidden" {...register('type')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Company Name"
          placeholder="Apex Constructions Pvt. Ltd."
          theme={theme}
          required
          error={errors.companyName?.message}
          {...register('companyName')}
        />
        <FormInput
          label="Your Name"
          placeholder="Suresh Reddy"
          theme={theme}
          required
          autoComplete="name"
          error={errors.contactName?.message}
          {...register('contactName')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Email"
          type="email"
          placeholder="you@company.com"
          theme={theme}
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <FormInput
          label="Phone"
          type="tel"
          placeholder="98XXXXXXXX"
          theme={theme}
          required
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <FormSelect
        label="City"
        options={[...CITIES]}
        placeholder="Select city"
        theme={theme}
        required
        error={errors.city?.message}
        {...register('city')}
      />

      <div>
        <p className={`text-xs font-semibold mb-2 ${theme === 'light' ? 'text-navy-mid' : 'text-brand-muted'}`}>
          Specialty <span className="text-red-400">*</span>
        </p>
        <div className="flex gap-3">
          {specialtyOption('Civil', 'Civil')}
          {specialtyOption('Interior', 'Interior')}
          {specialtyOption('Both', 'Both')}
        </div>
        {errors.specialty && (
          <p className="text-xs text-red-400 mt-1">{errors.specialty.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="Team Size"
          options={[...TEAM_SIZES]}
          placeholder="Select team size"
          theme={theme}
          required
          error={errors.teamSize?.message}
          {...register('teamSize')}
        />
        <FormSelect
          label="Avg. Project Size"
          options={[...AVG_PROJECT_SIZES]}
          placeholder="Select project size"
          theme={theme}
          required
          error={errors.avgProjectSize?.message}
          {...register('avgProjectSize')}
        />
      </div>

      {serverError && <p className="text-xs text-red-400 text-center">{serverError}</p>}

      <Button type="submit" variant="primary" loading={isSubmitting} className="w-full">
        Join as Contractor
      </Button>
    </form>
  )
}
