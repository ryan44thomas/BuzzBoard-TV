import type { Metadata } from 'next'
import { PatronForm } from '@/components/patron-form'

type Props = { params: Promise<{ screenId: string }> }

export const metadata: Metadata = { title: 'Choose Your Vibe | BuzzBoard TV', description: 'Design a shoutout and put your message on the big screen.' }

export default async function PlayPage({ params }: Props) {
  const { screenId } = await params
  return <PatronForm screenId={screenId} />
}
