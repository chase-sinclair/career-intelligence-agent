import type { Metadata } from 'next'
import AiDispatcherPage from '@/components/ai-dispatcher/AiDispatcherPage'

/**
 * Standalone case study for The AI Dispatcher. A static segment, so it takes precedence over
 * the `[slug]` redirect; the slug is also listed in STANDALONE_ROUTES on /projects.
 */
export const metadata: Metadata = {
  title: 'The AI Dispatcher · AI News & Commentary Product | Chase Sinclair',
  description:
    'An independent AI news and commentary product on X, powered by multi-model research, workflow automation in n8n and human-led editorial review in Telegram.',
}

export default function Page() {
  return <AiDispatcherPage />
}
