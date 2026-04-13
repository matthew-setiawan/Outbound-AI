import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Transparent SaaS Pricing | ATLAS — No Hidden Fees',
  description: 'Simple, scalable pricing for B2B outreach. Starter ($99/mo), Pro ($299/mo), or Enterprise. 20% off annual plans. Free trial, no credit card.',
  keywords: 'pricing, SaaS pricing, outreach tools, automation software',
}

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
