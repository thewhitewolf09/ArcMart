# ArcMart 🏗️

ArcMart is a modern, responsive web application built to revolutionize the construction industry by connecting Homeowners, Suppliers, Service Professionals, and Contractors on a single unified platform. This repository contains the landing page and waitlist registration system for the platform.

## 🚀 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Database / CRM:** [Airtable](https://airtable.com/)
- **Email Service:** [Resend](https://resend.com/)

---

## 🛠️ Getting Started

Follow these steps to set up the project locally.

### 1. Clone & Install
Clone the repository and install the dependencies:
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory (you can copy `.env.local.example` as a starting point) and add your credentials:

```env
# Airtable Configuration
AIRTABLE_API_KEY=patYourPersonalAccessToken...
AIRTABLE_BASE_ID=appYourBaseId...

# Airtable Tables Mapping
AIRTABLE_TABLE_HOMEOWNERS=tbl...
AIRTABLE_TABLE_SUPPLIERS=tbl...
AIRTABLE_TABLE_SERVICE_PROS=tbl...
AIRTABLE_TABLE_CONTRACTORS=tbl...

# Resend Email Configuration
RESEND_API_KEY=re_YourResendKey...

# Application URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Run the Development Server
Start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🏗️ Airtable Schema Configuration

The application uses a strict Zod schema validation that exactly maps to the columns configured in the Airtable base. If you need to add or change dropdown options (e.g., Plot Sizes, Budgets, Trades), you **must** update them in both places:
1. Your Airtable Column Settings.
2. The arrays defined in `lib/constants.ts`, `components/forms/SupplierForm.tsx`, and `components/forms/ServiceProviderForm.tsx`.

---

## 📧 Email Notifications

We use **Resend** to send instant, beautifully crafted HTML confirmation emails whenever a user signs up. 
- The email templates are located in `lib/email.ts`.
- **Note:** If you are testing without a verified domain, change the `FROM` email in `lib/email.ts` to `onboarding@resend.dev` and send test submissions to the exact email address registered with your Resend account.

---

## 📁 Project Structure

\`\`\`
.
├── app/                  # Next.js App Router pages and API routes
│   ├── api/waitlist/     # API endpoint for processing signups
│   └── join/             # Waitlist registration pages
├── components/           # Reusable React components
│   ├── forms/            # Specific form components (Homeowner, Contractor, etc.)
│   ├── ui/               # Base UI components (Buttons, Inputs, etc.)
│   └── home/             # Homepage sections
├── lib/                  # Utility functions and configurations
│   ├── airtable.ts       # Airtable API connection and mapping
│   ├── email.ts          # Resend API integration and HTML email templates
│   ├── constants.ts      # Dropdown options, content, and static data
│   └── validations.ts    # Zod schemas for form validation
└── public/               # Static assets (images, icons, etc.)
\`\`\`

---

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Import the project in Vercel.
3. Add all your Environment Variables from `.env.local` into the Vercel Dashboard.
4. Deploy!
