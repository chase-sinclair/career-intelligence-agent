import type { Metadata } from 'next'
import ProfilePage from '@/components/profile/ProfilePage'

export const metadata: Metadata = {
  title: 'Profile · Chase Sinclair',
  description:
    'Lead Data Scientist at Booz Allen Hamilton: career trajectory, experience, technical skills and certifications.',
}

export default function AboutPage() {
  return <ProfilePage />
}
