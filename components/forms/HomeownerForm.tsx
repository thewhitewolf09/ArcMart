'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { homeownerSchema, type HomeownerFormData } from '@/lib/validations'
import { FormInput, FormSelect } from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import SuccessState from './SuccessState'
import { CITIES, PLOT_SIZES, PROJECT_TYPES, BUDGET_RANGES, TIMELINES } from '@/lib/constants'

interface HomeownerFormProps {
  theme?: 'light' | 'dark'
}

export default function HomeownerForm({ theme = 'light' }: HomeownerFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HomeownerFormData>({
    resolver: zodResolver(homeownerSchema),
    defaultValues: { type: 'homeowner' },
  })

  const onSubmit = async (data: HomeownerFormData) => {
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

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input type="hidden" {...register('type')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Full Name"
          placeholder="Rahul Sharma"
          theme={theme}
          required
          autoComplete="name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <FormInput
          label="Email"
          type="email"
          placeholder="rahul@email.com"
          theme={theme}
          required
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Phone"
          type="tel"
          placeholder="98XXXXXXXX"
          theme={theme}
          required
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <FormSelect
          label="City"
          options={[...CITIES]}
          placeholder="Select your city"
          theme={theme}
          required
          error={errors.city?.message}
          {...register('city')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="Plot Size"
          options={[...PLOT_SIZES]}
          placeholder="Select plot size"
          theme={theme}
          required
          error={errors.plotSize?.message}
          {...register('plotSize')}
        />
        <FormSelect
          label="Project Type"
          options={[...PROJECT_TYPES]}
          placeholder="Select project type"
          theme={theme}
          required
          error={errors.projectType?.message}
          {...register('projectType')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="Expected Budget"
          options={[...BUDGET_RANGES]}
          placeholder="Select budget range"
          theme={theme}
          required
          error={errors.budget?.message}
          {...register('budget')}
        />
        <FormSelect
          label="Expected Timeline"
          options={[...TIMELINES]}
          placeholder="Select timeline"
          theme={theme}
          required
          error={errors.timeline?.message}
          {...register('timeline')}
        />
      </div>

      {serverError && (
        <p className="text-xs text-red-400 text-center">{serverError}</p>
      )}

      <Button type="submit" variant="primary" loading={isSubmitting} className="w-full">
        Get Early Access
      </Button>
    </form>
  )
}
