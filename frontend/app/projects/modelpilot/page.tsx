import type { Metadata } from 'next'
import ModelPilotPage from '@/components/modelpilot/ModelPilotPage'

/**
 * Standalone case study for ModelPilot. A static segment, so it takes
 * precedence over the `[slug]` redirect; the slug is also listed in
 * STANDALONE_ROUTES on /projects.
 */
export const metadata: Metadata = {
  title: 'ModelPilot · An AI Agent Skill for Claude Code & Codex | Chase Sinclair',
  description:
    'An installable agent skill that reads the active coding conversation against reviewed local model guidance and recommends a task-appropriate model and reasoning effort, evaluated in a matched four-case comparative study.',
}

export default function Page() {
  return <ModelPilotPage />
}
