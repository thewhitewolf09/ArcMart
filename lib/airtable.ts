import Airtable from 'airtable'
import type { WaitlistFormData } from './validations'

function getBase() {
  const apiKey = process.env.AIRTABLE_API_KEY
  const baseId = process.env.AIRTABLE_BASE_ID

  if (!apiKey || !baseId) {
    throw new Error('Airtable credentials are not configured')
  }

  return new Airtable({ apiKey }).base(baseId)
}

function requireTable(envName: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Airtable table ${envName} is not configured`)
  }
  return value
}

export async function saveToAirtable(data: WaitlistFormData): Promise<void> {
  const base = getBase()

  if (data.type === 'homeowner') {
    const table = requireTable('AIRTABLE_TABLE_HOMEOWNERS', process.env.AIRTABLE_TABLE_HOMEOWNERS)
    await base(table).create({
      Name: data.fullName,
      Email: data.email,
      Phone: data.phone,
      City: data.city,
      'Plot Size': data.plotSize,
      'Project Type': data.projectType,
      Budget: data.budget,
      Timeline: data.timeline,
      'Signed Up At': new Date().toISOString(),
    })
  } else if (data.type === 'supplier') {
    const table = requireTable('AIRTABLE_TABLE_SUPPLIERS', process.env.AIRTABLE_TABLE_SUPPLIERS)
    await base(table).create({
      'Business Name': data.businessName,
      'Owner Name': data.ownerName,
      Email: data.email,
      Phone: data.phone,
      City: data.city,
      Category: data.categories,
      'GST Number': data.gstNumber ?? '',
      'Years in Business': data.yearsInBusiness,
      'Signed Up At': new Date().toISOString(),
    })
  } else if (data.type === 'service_provider') {
    const table = requireTable('AIRTABLE_TABLE_SERVICE_PROS', process.env.AIRTABLE_TABLE_SERVICE_PROS)
    await base(table).create({
      'Full Name': data.fullName,
      Phone: data.phone,
      Trade: data.trade,
      City: data.city,
      'Locality/Area': data.locality,
      Experience: data.experience,
      Language: [data.language],
      'WhatsApp Opt-in': data.whatsapp,
      'Signed Up At': new Date().toISOString(),
    })
  } else if (data.type === 'contractor') {
    const table = requireTable('AIRTABLE_TABLE_CONTRACTORS', process.env.AIRTABLE_TABLE_CONTRACTORS)
    await base(table).create({
      'Company Name': data.companyName,
      'Contact Name': data.contactName,
      Email: data.email,
      Phone: data.phone,
      City: data.city,
      Specialty: data.specialty,
      'Team Size': data.teamSize,
      'Avg Project Size': data.avgProjectSize,
      'Signed Up At': new Date().toISOString(),
    })
  } else {
    // Exhaustive guard — prevents silent no-op on unknown type (would otherwise return success without saving)
    throw new Error(`Unsupported waitlist type: ${(data as { type: string }).type}`)
  }
}
