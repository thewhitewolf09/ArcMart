import { NextRequest, NextResponse } from 'next/server'
import { homeownerSchema, supplierSchema, serviceProviderSchema, contractorSchema } from '@/lib/validations'

async function trySave(data: unknown): Promise<void> {
  const { saveToAirtable } = await import('@/lib/airtable')
  await saveToAirtable(data as Parameters<typeof saveToAirtable>[0])
}

async function tryEmail(data: unknown): Promise<void> {
  const { sendConfirmationEmail } = await import('@/lib/email')
  await sendConfirmationEmail(data as Parameters<typeof sendConfirmationEmail>[0])
}

function parseBody(body: Record<string, unknown>) {
  const type = body.type

  if (type === 'homeowner') {
    return homeownerSchema.safeParse(body)
  } else if (type === 'supplier') {
    return supplierSchema.safeParse(body)
  } else if (type === 'service_provider') {
    return serviceProviderSchema.safeParse(body)
  } else if (type === 'contractor') {
    return contractorSchema.safeParse(body)
  }

  return { success: false, error: { flatten: () => ({ formErrors: ['Invalid type'] }) } } as const
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>
    const result = parseBody(body)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      )
    }

    const data = result.data

    const [saveResult, emailResult] = await Promise.allSettled([
      trySave(data),
      tryEmail(data),
    ])

    if (saveResult.status === 'rejected') {
      const err = saveResult.reason
      const isConfig = err instanceof Error && err.message.includes('not configured')
      console.error('Airtable save failed:', err)
      if (isConfig) {
        // Do not return success when persistence is not configured — caller must not show "You're on the list"
        return NextResponse.json(
          { error: 'Service temporarily unavailable — please try again later' },
          { status: 503 }
        )
      }
      return NextResponse.json({ error: 'Failed to save signup' }, { status: 500 })
    }

    if (emailResult.status === 'rejected') {
      const err = emailResult.reason
      const isConfig = err instanceof Error && err.message.includes('not configured')
      if (!isConfig) {
        console.error('Email send failed:', err)
      } else {
        console.warn('Resend not configured — skipping email')
      }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Waitlist API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok' })
}
