'use client'

import { useEffect, useRef } from 'react'
import styles from './Ledger.module.css'

/** Place inside the existing position:relative hero. Silent looping auto-play video with single light gradient. */
export default function Ledger({ shade = true }: { shade?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const host = el.parentElement!
    let path = ''
    let inView = true
    const sync = () => {
      const portrait = host.clientHeight > host.clientWidth
      const next = '/electrocom/Ledger-' + (portrait ? 'Mobile' : 'Desktop')
      const play = !motion.matches && inView && !document.hidden
      if (path !== next) {
        path = next
        el.muted = true
        el.preload = play ? 'auto' : 'none'
        el.poster = path + '.jpg'
        el.src = path + '.mp4'
      }
      if (play && el.paused) void el.play().catch(() => {})
      if (!play) el.pause()
    }
    const observer = new ResizeObserver(sync)
    const visibility = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync() })
    observer.observe(host)
    visibility.observe(host)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      observer.disconnect()
      visibility.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      el.pause()
    }
  }, [])

  return (
    <div className={styles.film} aria-hidden="true">
      <video ref={ref} loop muted playsInline autoPlay preload="auto" tabIndex={-1} />
      {shade && <div className={styles.shade} />}
    </div>
  )
}
