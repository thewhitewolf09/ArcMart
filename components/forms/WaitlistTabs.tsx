'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'
import HomeownerForm from './HomeownerForm'
import SupplierForm from './SupplierForm'
import ServiceProviderForm from './ServiceProviderForm'
import ContractorForm from './ContractorForm'

type Tab = 'homeowner' | 'supplier' | 'service_provider' | 'contractor'

const TABS: { id: Tab; label: string }[] = [
  { id: 'homeowner', label: 'Homeowner' },
  { id: 'supplier', label: 'Supplier' },
  { id: 'service_provider', label: 'Professional' },
  { id: 'contractor', label: 'Contractor' },
]

interface WaitlistTabsProps {
  theme?: 'light' | 'dark'
  defaultTab?: Tab
}

export default function WaitlistTabs({ theme = 'light', defaultTab = 'homeowner' }: WaitlistTabsProps) {
  const [active, setActive] = useState<Tab>(defaultTab)
  const searchParams = useSearchParams()

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as Tab
    if (TABS.some((t) => t.id === hash)) setActive(hash)
  }, [searchParams])

  const isDark = theme === 'dark'
  const tabBarBase = 'flex rounded-lg p-1 mb-6'
  const tabBarCls = isDark ? `${tabBarBase} bg-navy-deep/40` : `${tabBarBase} bg-off-white`

  const tabBtnBase = 'flex-1 py-2 px-1 text-xs font-semibold rounded-md transition-all duration-200 whitespace-nowrap'
  const tabActive = isDark
    ? 'bg-navy-mid text-off-white shadow-sm'
    : 'bg-white text-navy-deep shadow-sm border border-light-border'
  const tabInactive = isDark
    ? 'text-brand-muted hover:text-off-white'
    : 'text-brand-slate hover:text-navy-mid'

  return (
    <div>
      <div className={tabBarCls} role="tablist" aria-label="Waitlist form tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={cn(tabBtnBase, active === tab.id ? tabActive : tabInactive)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`tabpanel-${active}`}
        role="tabpanel"
        aria-label={`${active} form`}
      >
        {active === 'homeowner' && <HomeownerForm theme={theme} />}
        {active === 'supplier' && <SupplierForm theme={theme} />}
        {active === 'service_provider' && <ServiceProviderForm theme={theme} />}
        {active === 'contractor' && <ContractorForm theme={theme} />}
      </div>
    </div>
  )
}
