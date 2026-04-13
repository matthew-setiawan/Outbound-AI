import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Deal Sourcing Software for M&A Teams | ATLAS — Find Acquisitions Faster',
  description: 'Automate deal sourcing: AI finds acquisition targets, qualifies intent, books calls with your team. Start free for business development.',
  keywords: 'deal sourcing, acquisition software, M&A automation, business development tools',
}

export default function SalesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
