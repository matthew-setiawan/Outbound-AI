import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Automation for Hiring, Sales, Consulting & Founders | ATLAS',
  description: 'One platform, 4 use cases: hire faster, source deals, book clients, find co-founders. AI qualifies leads 24/7. Start free.',
  keywords: 'AI automation, lead qualification, business automation, outreach software',
}

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
