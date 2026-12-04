import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, ScanLine } from 'lucide-react'
import { BrandLockup } from '@/components/brand-lockup'

export default function HomePage() {
  return (
    <main className="home-shell">
      <header className="home-nav"><BrandLockup variant="home" /><a href="/tv/demo" className="nav-link">VIEW THE DEMO <ArrowUpRight aria-hidden="true" /></a></header>
      <section className="home-hero">
        <div className="home-eyebrow">LIVE FROM THE ROOM</div>
        <h1>Put your message<br /><em>on the big screen.</em></h1>
        <p>Make the room look up. Build a shoutout, send it to the screen, and save the moment to your camera roll.</p>
        <div className="home-actions"><Link href="/tv/demo" className="home-cta">See the TV screen <ArrowUpRight aria-hidden="true" /></Link><Link href="/play/demo" className="home-secondary"><ScanLine aria-hidden="true" /> Try the mobile studio</Link></div>
        <div className="hero-caption"><ArrowDownRight aria-hidden="true" /> TWO SIDES. ONE SHOW.</div>
      </section>
      <footer className="home-footer"><span>BUZZBOARD TV — CROWD-POWERED MOMENTS</span><span>PUT YOUR MESSAGE ON THE BIG SCREEN</span></footer>
    </main>
  )
}
