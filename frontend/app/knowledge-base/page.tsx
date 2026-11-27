import type { Metadata } from 'next'
import KnowledgeBaseClient from './KnowledgeBaseClient'

export const metadata: Metadata = {
  title: 'Ask About Chase · Chase Sinclair',
  description:
    'Ask the grounded career knowledge base about Chase Sinclair. Every answer is cited with source evidence and scored for faithfulness.',
}

/** Direct route to the same Ask About Chase interface `/#ask` renders. Kept for
 *  bookmarks, older links and the `?q=` tie-ins. */
export default function KnowledgeBasePage() {
  return <KnowledgeBaseClient />
}
