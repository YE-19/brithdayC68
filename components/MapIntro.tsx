'use client'

import { useState } from 'react'
import GiftClient from '@/components/GiftClient'
import type { GiftData } from '@/lib/giftData'
import styles from './MapIntro.module.css'

interface MapIntroProps {
  data: GiftData
}

const route = 'M 530 245 C 475 212, 430 185, 382 164 S 302 125, 245 100'

export default function MapIntro({ data }: MapIntroProps) {
  const [hasEntered, setHasEntered] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  if (hasEntered) {
    return <GiftClient data={data} />
  }

  return (
    <>
      {isLeaving && (
        <div className={styles.websiteBehind}>
          <GiftClient data={data} />
        </div>
      )}
      <main className={`${styles.page} ${isLeaving ? styles.pageLeaving : ''}`}>
        <section
          className={styles.card}
          aria-labelledby="journey-title"
          onAnimationEnd={(event) => {
            if (isLeaving && event.target === event.currentTarget) {
              setHasEntered(true)
            }
          }}
        >
        <p className={styles.eyebrow}>OUR LOVE STORY <span aria-hidden="true">♡</span></p>

        <svg
          className={styles.map}
          viewBox="0 0 640 320"
          role="img"
          aria-labelledby="map-title map-description"
        >
          <title id="map-title">A journey from Cairo to Mansoura</title>
          <desc id="map-description">A pink route travels from Cairo to Mansoura.</desc>
          <path className={styles.mapLine} d="M28 66 C130 25 176 86 236 61 S339 52 393 81 S518 40 612 75" />
          <path className={styles.mapLine} d="M22 257 C112 220 181 264 244 230 S359 254 417 224 S525 255 618 206" />
          <path className={styles.mapLine} d="M112 20 C145 92 106 151 161 201 S190 272 177 308" />
          <path className={styles.mapLine} d="M504 10 C462 69 516 117 477 173 S493 245 526 305" />
          <path className={styles.routeShadow} d={route} />
          <path className={styles.route} d={route} />
          <circle className={styles.traveler} r="5">
            <animateMotion dur="3s" begin="0.2s" fill="freeze" path={route} />
          </circle>

          <g className={styles.city} transform="translate(530 245)">
            <circle className={styles.pinHalo} r="12" />
            <circle className={styles.pin} r="4" />
            <text x="15" y="5">CAIRO</text>
          </g>
          <g className={styles.city} transform="translate(245 100)">
            <circle className={styles.pinHalo} r="12" />
            <circle className={styles.pin} r="4" />
            <text x="-15" y="-17" textAnchor="end">MANSOURA</text>
          </g>
          <g className={styles.hearts} aria-hidden="true">
            <path d="M396 108c0-6 8-7 10-1 3-6 11-5 11 1 0 5-11 12-11 12s-10-7-10-12Z" />
            <path d="M433 128c0-4 6-5 7-1 2-4 8-3 8 1 0 4-7 9-7 9s-8-5-8-9Z" />
          </g>
        </svg>

        <h1 id="journey-title">
          from <span>Cairo</span>
          <br />
          to <span>Mansoura</span>
        </h1>
        <p className={styles.caption}>
          Across cities, my heart always finds its way to you <span aria-hidden="true">♥</span>
        </p>
          <button
            className={styles.enterButton}
            onClick={() => setIsLeaving(true)}
            disabled={isLeaving}
          >
            Enter website <span aria-hidden="true">→</span>
          </button>
        </section>
      </main>
    </>
  )
}
