import type { Metadata } from 'next'
import { TvDisplay } from '@/components/tv-display'

type Props = { params: Promise<{ screenId: string }> }

export const metadata: Metadata = { title: 'Live TV Display | BuzzBoard TV', description: 'The live BuzzBoard TV shoutout screen.' }

export default async function TvPage({ params }: Props) {
  const { screenId } = await params
  return <TvDisplay screenId={screenId} />
}
