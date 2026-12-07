import giftData from '@/lib/giftData'
import MapIntro from '@/components/MapIntro'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'A Special Message for Adham',
  description: 'A heartfelt message for someone special.',
}

export default function Home() {
  const data = giftData.adham || giftData.aya
  return <MapIntro data={data} />
}
