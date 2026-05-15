import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — ArcMart',
  description: 'ArcMart Privacy Policy — how we collect, use and protect your personal data under Indian law including the DPDP Act 2023.',
}

const LAST_UPDATED = '15 May 2026'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <h2 className="font-heading font-bold text-navy-deep text-xl mb-4">{title}</h2>
      <div className="space-y-3 text-brand-slate text-sm leading-relaxed">{children}</div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <div className="bg-off-white min-h-screen">
      <section className="bg-navy-deep pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-3">Legal</p>
          <h1 className="font-heading font-bold text-off-white text-3xl sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-brand-muted text-sm">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-light-border p-7 sm:p-10">
          <p className="text-sm text-brand-slate leading-relaxed mb-10">
            ArcMart Technologies Pvt. Ltd. (&#34;ArcMart&#34;, &#34;we&#34;, &#34;our&#34;, &#34;us&#34;) is committed to protecting your
            personal data. This Privacy Policy explains how we collect, use, share and protect
            your information in accordance with the Digital Personal Data Protection Act, 2023
            (DPDP Act) and applicable Indian law.
          </p>

          <Section id="data-collected" title="1. Data We Collect">
            <p>We collect the following categories of personal data:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Identity data:</strong> Full name, business name</li>
              <li><strong>Contact data:</strong> Email address, phone number, city, locality</li>
              <li><strong>Project data:</strong> Plot size, project type, budget, timeline (for homeowners)</li>
              <li><strong>Business data:</strong> GST number, business category, years in operation (for suppliers/contractors)</li>
              <li><strong>Usage data:</strong> IP address, browser type, pages visited, time spent on pages</li>
              <li><strong>Communication data:</strong> Messages sent through our contact form</li>
            </ul>
          </Section>

          <Section id="data-use" title="2. How We Use Your Data">
            <p>We use your personal data to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Process and manage your waitlist application</li>
              <li>Send you launch notifications and product updates for which you have given consent</li>
              <li>Match homeowners with relevant suppliers and professionals</li>
              <li>Improve our platform and user experience</li>
              <li>Comply with legal obligations</li>
              <li>Detect and prevent fraud or abuse</li>
            </ul>
            <p>We process your data on the legal basis of your consent (provided when you sign up) and legitimate interests (operating and improving our platform).</p>
          </Section>

          <Section id="data-sharing" title="3. Data Sharing">
            <p>We do not sell your personal data. We may share your data with:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Service providers:</strong> Airtable (data storage), Resend (email delivery), Vercel (hosting) — all bound by data processing agreements</li>
              <li><strong>Platform users:</strong> Relevant profile information shared between homeowners and verified suppliers/professionals to facilitate connections</li>
              <li><strong>Legal authorities:</strong> When required by law or court order</li>
            </ul>
          </Section>

          <Section id="data-rights" title="4. Your Rights Under the DPDP Act 2023">
            <p>As a data principal under India&#39;s Digital Personal Data Protection Act, 2023, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Access:</strong> Request a summary of your personal data we process</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Erasure:</strong> Request deletion of your personal data (subject to legal obligations)</li>
              <li><strong>Grievance redressal:</strong> File a complaint with our grievance officer</li>
              <li><strong>Nominate:</strong> Nominate another individual to exercise rights on your behalf in case of death or incapacity</li>
            </ul>
            <p>To exercise these rights, email us at <strong>privacy@arcmart.in</strong>. We will respond within 72 hours.</p>
          </Section>

          <Section id="data-retention" title="5. Data Retention">
            <p>We retain your data for as long as necessary to provide our services or as required by law. Waitlist data is retained until the relevant service launches in your city or until you request deletion. After account deletion, we may retain anonymised, aggregated data for analytical purposes.</p>
          </Section>

          <Section id="cookies" title="6. Cookies and Tracking">
            <p>We use essential cookies required for the website to function, and analytics cookies (via privacy-preserving tools) to understand how users interact with our platform. You can disable non-essential cookies in your browser settings. We do not use cross-site tracking cookies.</p>
          </Section>

          <Section id="security" title="7. Data Security">
            <p>We implement industry-standard security measures including TLS encryption in transit, access controls, and regular security reviews. However, no system is completely secure. We will notify you of any data breach that materially affects your rights within 72 hours of becoming aware of it, as required under the DPDP Act.</p>
          </Section>

          <Section id="children" title="8. Children's Privacy">
            <p>ArcMart is not directed at individuals under 18. We do not knowingly collect personal data from minors. If you believe we have inadvertently collected such data, please contact us immediately.</p>
          </Section>

          <Section id="grievance" title="9. Grievance Officer">
            <p>
              In accordance with the DPDP Act 2023 and Information Technology Act, the name and contact details of our Grievance Officer are:<br />
              <strong>Name:</strong> ArcMart Grievance Officer<br />
              <strong>Email:</strong> privacy@arcmart.in<br />
              <strong>Address:</strong> ArcMart Technologies Pvt. Ltd., WeWork, Sector 135, Noida, UP 201304
            </p>
          </Section>

          <Section id="updates" title="10. Updates to this Policy">
            <p>We may update this Privacy Policy periodically. We will notify you of significant changes by email (if you are on our waitlist) or by posting a prominent notice on our website. Continued use of our services after changes constitutes acceptance of the updated policy.</p>
          </Section>

          <div className="pt-6 border-t border-light-border">
            <p className="text-xs text-brand-muted">
              Questions about this policy? Email us at{' '}
              <a href="mailto:privacy@arcmart.in" className="text-navy-mid underline underline-offset-2">
                privacy@arcmart.in
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
