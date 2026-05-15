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

export async function saveToAirtable(data: WaitlistFormData): Promise<void> {
  const base = getBase()

  if (data.type === 'homeowner') {
    await base(process.env.AIRTABLE_TABLE_HOMEOWNERS!).create({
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
    await base(process.env.AIRTABLE_TABLE_SUPPLIERS!).create({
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
    await base(process.env.AIRTABLE_TABLE_SERVICE_PROS!).create({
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
    await base(process.env.AIRTABLE_TABLE_CONTRACTORS!).create({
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
  }
}
