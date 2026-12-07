import { notFound } from 'next/navigation'
import giftData from '@/lib/giftData'
import MapIntro from '@/components/MapIntro'
import type { Metadata } from 'next'

interface PageProps {
  params: { id: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const data = giftData[params.id.toLowerCase()]
  if (!data) return { title: 'Gift Not Found' }
  return {
    title: `Happy Birthday ${data.name}! 🎂`,
    description: `A special birthday message for ${data.name}`,
  }
}

export default function GiftPage({ params }: PageProps) {
  const id = params.id.toLowerCase()
  const data = giftData[id]

  if (!data) {
    notFound()
  }

  return <MapIntro data={data} />
}
