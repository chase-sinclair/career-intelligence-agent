import type { Metadata } from 'next'
import HomeDeck from '@/components/home/HomeDeck'

export const metadata: Metadata = {
  title: 'Chase Sinclair · Lead Data Scientist',
  description:
    'Chase Sinclair is a data scientist and data engineer building production analytics, RAG pipelines, and agentic systems end-to-end. Ask the grounded career knowledge base anything.',
}

export default function HomePage() {
  return <HomeDeck />
}
