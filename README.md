This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Portfolio

Personal portfolio website for Zaryab Anwar - Full Stack Engineer

## Features

- Responsive design with mobile-first approach
- Smooth animations using GSAP
- Contact form with Resend email integration
- 6 featured projects showcase
- Skills and experience sections

## Contact Form Setup (Resend)

The contact form is integrated with [Resend](https://resend.com) for sending emails.

### Setup Instructions:

1. **Get your Resend API Key:**
   - Sign up at [resend.com](https://resend.com)
   - Go to API Keys section
   - Create a new API key

2. **Configure Environment Variables:**
   - Copy `.env.local.example` to `.env.local`
   - Add your Resend API key:
     ```
     RESEND_API_KEY=re_your_actual_api_key_here
     ```

3. **Update Email Configuration:**
   - In `app/api/contact/route.ts`, update the `from` email address
   - For production, use a verified domain (e.g., `contact@yourdomain.com`)
   - For testing, you can use the default `onboarding@resend.dev`

4. **For Vercel Deployment:**
   - Add `RESEND_API_KEY` in your Vercel project settings under Environment Variables
   - Deploy and your contact form will be ready!

### Local Development:

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local and add your RESEND_API_KEY

# Run development server
npm run dev
```

## Tech Stack

- **Framework:** Next.js 16
- **Styling:** Tailwind CSS
- **Animations:** GSAP
- **Email Service:** Resend
- **Language:** TypeScript

## Deploy on Vercel

The easiest way to deploy is using [Vercel](https://vercel.com). Make sure to add your `RESEND_API_KEY` in the environment variables section.

