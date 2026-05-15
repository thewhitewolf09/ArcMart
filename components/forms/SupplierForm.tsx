'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { supplierSchema, type SupplierFormData } from '@/lib/validations'
import { FormInput, FormSelect } from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import SuccessState from './SuccessState'
import { CITIES, BUSINESS_CATEGORIES } from '@/lib/constants'
import { cn } from '@/lib/utils'

const YEARS_OPTIONS = ['Less than 1 yr', '1–3 yrs', '3–5 yrs', '5–10 yrs', '10+ yrs']

interface SupplierFormProps {
  theme?: 'light' | 'dark'
}

export default function SupplierForm({ theme = 'light' }: SupplierFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SupplierFormData>({
    resolver: zodResolver(supplierSchema),
    defaultValues: { type: 'supplier', categories: [] },
  })

  const toggleCategory = (cat: string) => {
    const updated = selectedCategories.includes(cat)
      ? selectedCategories.filter((c) => c !== cat)
      : [...selectedCategories, cat]
    setSelectedCategories(updated)
    setValue('categories', updated, { shouldValidate: true })
  }

  const onSubmit = async (data: SupplierFormData) => {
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

  const tagBase = 'px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer select-none transition-all duration-150'
  const tagActive = theme === 'light'
    ? 'bg-navy-deep text-off-white border-navy-deep'
    : 'bg-off-white text-navy-deep border-off-white'
  const tagInactive = theme === 'light'
    ? 'bg-transparent text-brand-slate border-light-border hover:border-navy-light hover:text-navy-mid'
    : 'bg-transparent text-brand-muted border-navy-light hover:border-brand-slate hover:text-off-white'

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input type="hidden" {...register('type')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Business Name"
          placeholder="Sharma Tiles & Marbles"
          theme={theme}
          required
          error={errors.businessName?.message}
          {...register('businessName')}
        />
        <FormInput
          label="Owner Name"
          placeholder="Anil Sharma"
          theme={theme}
          required
          autoComplete="name"
          error={errors.ownerName?.message}
          {...register('ownerName')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Email"
          type="email"
          placeholder="contact@business.com"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="City"
          options={[...CITIES]}
          placeholder="Select city"
          theme={theme}
          required
          error={errors.city?.message}
          {...register('city')}
        />
        <FormSelect
          label="Years in Business"
          options={YEARS_OPTIONS}
          placeholder="Select experience"
          theme={theme}
          required
          error={errors.yearsInBusiness?.message}
          {...register('yearsInBusiness')}
        />
      </div>

      <div>
        <p className={`text-xs font-semibold mb-2 ${theme === 'light' ? 'text-navy-mid' : 'text-brand-muted'}`}>
          Business Categories <span className="text-red-400">*</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {BUSINESS_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={cn(tagBase, selectedCategories.includes(cat) ? tagActive : tagInactive)}
            >
              {cat}
            </button>
          ))}
        </div>
        {errors.categories && (
          <p className="text-xs text-red-400 mt-1">{errors.categories.message}</p>
        )}
      </div>

      <FormInput
        label="GST Number (optional)"
        placeholder="29AAAAA0000A1Z5"
        theme={theme}
        error={errors.gstNumber?.message}
        {...register('gstNumber')}
      />

      {serverError && <p className="text-xs text-red-400 text-center">{serverError}</p>}

      <Button type="submit" variant="primary" loading={isSubmitting} className="w-full">
        List My Business Free
      </Button>
    </form>
  )
}
