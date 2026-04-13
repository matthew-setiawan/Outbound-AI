import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Recruiter for Hiring Teams | ATLAS — Hire 3x Faster',
  description: 'ATLAS qualifies candidates 24/7. Reduce time-to-hire from weeks to days. No unqualified calls. Free trial for recruiting teams.',
  keywords: 'AI recruiter, recruiting automation, candidate sourcing, hiring software',
}

export default function HiringLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
