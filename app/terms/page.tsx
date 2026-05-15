import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — ArcMart',
  description: 'ArcMart Terms of Service — the rules and conditions governing use of the ArcMart platform.',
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

export default function TermsPage() {
  return (
    <div className="bg-off-white min-h-screen">
      <section className="bg-navy-deep pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-3">Legal</p>
          <h1 className="font-heading font-bold text-off-white text-3xl sm:text-4xl">Terms of Service</h1>
          <p className="mt-3 text-brand-muted text-sm">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-light-border p-7 sm:p-10">
          <p className="text-sm text-brand-slate leading-relaxed mb-10">
            These Terms of Service (&#34;Terms&#34;) govern your access to and use of the ArcMart platform
            operated by ArcMart Technologies Pvt. Ltd. (&#34;ArcMart&#34;, &#34;we&#34;, &#34;our&#34;). By joining the
            waitlist or using our platform, you agree to these Terms. Please read them carefully.
          </p>

          <Section id="eligibility" title="1. Eligibility">
            <p>You must be at least 18 years old and capable of entering into a legally binding agreement under Indian law to use ArcMart. By using the platform, you represent that you meet these requirements.</p>
          </Section>

          <Section id="waitlist" title="2. Waitlist Registration">
            <p>By joining the ArcMart waitlist, you consent to receiving:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>A confirmation of your waitlist registration</li>
              <li>A launch notification when ArcMart becomes available in your city</li>
              <li>Occasional product updates relevant to your selected role</li>
            </ul>
            <p>You may unsubscribe from communications at any time using the unsubscribe link in any email we send. Joining the waitlist does not guarantee access to any paid tier or specific feature of the platform.</p>
          </Section>

          <Section id="user-conduct" title="3. User Conduct">
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide false, misleading or fraudulent information during registration</li>
              <li>Impersonate any person or entity</li>
              <li>Use the platform for any unlawful purpose</li>
              <li>Attempt to gain unauthorised access to any part of the platform</li>
              <li>Upload malicious code or interfere with platform operations</li>
              <li>Circumvent any escrow or payment protection mechanisms once live</li>
            </ul>
          </Section>

          <Section id="supplier-terms" title="4. Supplier and Professional Terms">
            <p>Suppliers and service professionals who list on ArcMart agree to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide accurate business information including GST details where requested</li>
              <li>Respond to homeowner enquiries within the committed response time</li>
              <li>Honour quoted prices and delivery timelines</li>
              <li>Not engage in fake reviews or review manipulation</li>
              <li>Comply with all applicable Indian laws including GST, labour and consumer protection laws</li>
            </ul>
            <p>ArcMart reserves the right to delist any supplier or professional for policy violations without notice.</p>
          </Section>

          <Section id="platform-role" title="5. ArcMart's Role">
            <p>ArcMart is a marketplace platform and intermediary. We facilitate connections between homeowners, suppliers and service professionals. We are not a party to any transaction or contract between users. We do not guarantee the quality, legality, or timeliness of services or products listed on the platform.</p>
            <p>During the pre-launch phase, ArcMart provides only waitlist registration services. The full platform, including AI floor plan generation, supplier discovery and escrow payments, will be available at launch.</p>
          </Section>

          <Section id="ip" title="6. Intellectual Property">
            <p>All content on the ArcMart platform — including the AI floor plan generation system, product design, copy, branding and software — is the exclusive property of ArcMart Technologies Pvt. Ltd. You may not reproduce, distribute or create derivative works without our written permission.</p>
            <p>By submitting content to ArcMart (such as business photos or project descriptions), you grant us a non-exclusive, royalty-free licence to use that content for platform operations and marketing purposes.</p>
          </Section>

          <Section id="disclaimer" title="7. Disclaimer of Warranties">
            <p>The platform is provided &#34;as is&#34; and &#34;as available&#34; without warranties of any kind. We do not warrant that the platform will be error-free, uninterrupted or free of security vulnerabilities. Cost estimates and pricing information on the platform are indicative and may vary based on market conditions.</p>
          </Section>

          <Section id="liability" title="8. Limitation of Liability">
            <p>To the maximum extent permitted by Indian law, ArcMart&#39;s liability to you for any claim arising from use of the platform shall not exceed the fees paid by you to ArcMart in the three months preceding the claim. We are not liable for indirect, incidental, consequential or punitive damages.</p>
          </Section>

          <Section id="governing-law" title="9. Governing Law and Disputes">
            <p>These Terms are governed by the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Noida, Uttar Pradesh, India.</p>
            <p>We encourage you to contact us first to resolve any dispute informally at <strong>legal@arcmart.in</strong>.</p>
          </Section>

          <Section id="changes" title="10. Changes to These Terms">
            <p>We may update these Terms periodically. We will notify waitlist members of material changes by email. Continued use of the platform after notification constitutes acceptance of the updated Terms. If you do not agree to the updated Terms, you may request deletion of your data by emailing privacy@arcmart.in.</p>
          </Section>

          <div className="pt-6 border-t border-light-border">
            <p className="text-xs text-brand-muted">
              Questions about these Terms? Email us at{' '}
              <a href="mailto:legal@arcmart.in" className="text-navy-mid underline underline-offset-2">
                legal@arcmart.in
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
