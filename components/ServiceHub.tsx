'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import gsap from 'gsap'

const SERVICES = [
  { id: 'studio',  label: 'Studio',    sub: 'Дизайн & разработка',       url: '/studio',  num: '01' },
  { id: 'news',    label: 'Новости',   sub: 'Обновления & анонсы',        url: '/news',    num: '02' },
  { id: 'lab',     label: 'Lab',       sub: 'Эксперименты & исследования', url: '/lab',     num: '03' },
  { id: 'archive', label: 'Archive',   sub: 'Архив проектов',              url: '/archive', num: '04' },
  { id: 'about',   label: 'О нас',     sub: 'Контакт & инфо',             url: '/about',   num: '05' },
]

export default function ServiceHub() {
  const [active, setActive]     = useState(0)
  const [locked, setLocked]     = useState(false)
  const isFirst = useRef(true)

  const titleRef   = useRef<HTMLDivElement>(null)
  const reflectRef = useRef<HTMLDivElement>(null)
  const subRef     = useRef<HTMLParagraphElement>(null)
  const btnRef     = useRef<HTMLAnchorElement>(null)
  const numRef     = useRef<HTMLSpanElement>(null)
  const bladeRef   = useRef<HTMLDivElement>(null)
  const orb1Ref    = useRef<HTMLDivElement>(null)
  const orb2Ref    = useRef<HTMLDivElement>(null)
  const orb3Ref    = useRef<HTMLDivElement>(null)
  const bgNumRef   = useRef<HTMLDivElement>(null)

  // atmosphere orb drift
  useEffect(() => {
    const o = { ease: 'sine.inOut' as const, repeat: -1, yoyo: true }
    gsap.to(orb1Ref.current, { x: 60, y: -40, duration: 9, ...o })
    gsap.to(orb2Ref.current, { x: -50, y: 35, duration: 12, delay: 2, ...o })
    gsap.to(orb3Ref.current, { x: 35, y: 55, duration: 10, delay: 5, ...o })
  }, [])

  // content animation (entrance + every active change)
  useEffect(() => {
    const els = [numRef.current, titleRef.current, subRef.current, btnRef.current, reflectRef.current, bgNumRef.current]

    if (isFirst.current) {
      isFirst.current = false
      gsap.fromTo(els,
        { y: 55, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power4.out', stagger: 0.08, delay: 0.3 }
      )
    } else {
      gsap.set(els, { y: 40, opacity: 0, clipPath: 'inset(100% 0 0 0)' })
      gsap.to(els, {
        y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)',
        duration: 0.65, ease: 'power4.out', stagger: 0.07,
        onComplete: () => setLocked(false),
      })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  const switchTo = useCallback((idx: number) => {
    if (idx === active || locked) return
    setLocked(true)

    const tl = gsap.timeline()

    // blade sweep
    tl.fromTo(bladeRef.current,
      { xPercent: -105 },
      { xPercent: 115, duration: 0.52, ease: 'expo.inOut' }
    )

    // content out
    tl.to(
      [numRef.current, titleRef.current, subRef.current, btnRef.current, reflectRef.current, bgNumRef.current],
      { y: -22, opacity: 0, duration: 0.22, ease: 'power2.in', stagger: 0.03 },
      0.04
    )

    tl.call(() => setActive(idx), [], 0.28)
  }, [active, locked])

  const svc = SERVICES[active]

  return (
    <>
      {/* SVG liquid-glass filter */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden>
        <defs>
          <filter id="liquid">
            <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* atmosphere orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
        <div ref={orb1Ref} className="absolute" style={{
          width: 580, height: 580, borderRadius: '50%',
          top: '-10%', left: '-8%',
          background: 'radial-gradient(circle, rgba(0,0,0,0.028) 0%, transparent 68%)',
          filter: 'blur(48px)',
        }} />
        <div ref={orb2Ref} className="absolute" style={{
          width: 420, height: 420, borderRadius: '50%',
          bottom: '0%', right: '8%',
          background: 'radial-gradient(circle, rgba(0,0,0,0.022) 0%, transparent 65%)',
          filter: 'blur(36px)',
        }} />
        <div ref={orb3Ref} className="absolute" style={{
          width: 320, height: 320, borderRadius: '50%',
          top: '38%', left: '38%',
          background: 'radial-gradient(circle, rgba(0,0,0,0.016) 0%, transparent 60%)',
          filter: 'blur(52px)',
        }} />
      </div>

      {/* main layout */}
      <div className="relative flex flex-col w-full h-full" style={{ zIndex: 10 }}>

        {/* header */}
        <header className="flex items-center justify-between px-8 md:px-12 py-5 border-b border-black/[0.05]">
          <span className="font-black text-[1.1rem] tracking-[-0.04em] select-none">folder.su</span>
          <div className="flex items-center gap-6">
            <span className="hidden sm:block text-[0.65rem] font-semibold tracking-[0.22em] text-black/30 uppercase">Хаб</span>
            <span className="text-[0.65rem] font-semibold tracking-[0.22em] text-black/30 uppercase">2025</span>
          </div>
        </header>

        {/* body */}
        <div className="flex-1 flex overflow-hidden">

          {/* ── left stage ── */}
          <div className="flex-1 relative flex flex-col justify-center px-8 md:px-14 lg:px-20 overflow-hidden">

            {/* static glass-cut decorative lines */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div style={{
                position: 'absolute', top: 0, left: '52%',
                width: 1.5, height: '115%',
                transform: 'rotate(11deg) translateY(-7%)',
                background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.85) 30%, rgba(255,255,255,0.95) 50%, rgba(255,255,255,0.85) 70%, transparent 100%)',
              }} />
              <div style={{
                position: 'absolute', top: 0, left: '53.5%',
                width: 0.5, height: '115%',
                transform: 'rotate(11deg) translateY(-7%)',
                background: 'linear-gradient(to bottom, transparent 5%, rgba(255,255,255,0.55) 40%, rgba(255,255,255,0.55) 60%, transparent 95%)',
              }} />
            </div>

            {/* sweeping blade on transition */}
            <div
              ref={bladeRef}
              className="absolute inset-y-0 pointer-events-none"
              style={{
                width: 18,
                transform: 'skewX(-7deg)',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.88) 40%, rgba(255,255,255,0.96) 50%, rgba(255,255,255,0.88) 60%, transparent)',
                filter: 'blur(1px)',
                zIndex: 20,
              }}
            />

            {/* big faint bg index number */}
            <div
              ref={bgNumRef}
              className="absolute select-none pointer-events-none font-black"
              style={{
                fontSize: 'clamp(12rem, 30vw, 30rem)',
                color: 'rgba(0,0,0,0.025)',
                lineHeight: 1,
                bottom: '-0.12em',
                left: '-0.04em',
                letterSpacing: '-0.06em',
              }}
            >
              {svc.num}
            </div>

            {/* service index label */}
            <span
              ref={numRef}
              className="text-[0.62rem] font-bold tracking-[0.28em] text-black/35 uppercase mb-5 block"
            >
              {svc.num}&nbsp;/&nbsp;{SERVICES.length.toString().padStart(2,'0')}
            </span>

            {/* large title + mirror */}
            <div className="relative" style={{ lineHeight: 0.92 }}>
              <div
                ref={titleRef}
                className="font-black tracking-[-0.05em] select-none leading-none"
                style={{ fontSize: 'clamp(3.8rem, 10.5vw, 12.5rem)' }}
              >
                {svc.label}
              </div>

              {/* mirror reflection */}
              <div
                ref={reflectRef}
                aria-hidden
                className="font-black tracking-[-0.05em] select-none pointer-events-none leading-none"
                style={{
                  fontSize: 'clamp(3.8rem, 10.5vw, 12.5rem)',
                  transform: 'scaleY(-1)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.14) 0%, transparent 52%)',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.14) 0%, transparent 52%)',
                  marginTop: '-0.04em',
                  color: '#0d0d0d',
                }}
              >
                {svc.label}
              </div>
            </div>

            {/* subtitle */}
            <p
              ref={subRef}
              className="mt-6 text-sm font-medium text-black/45 tracking-wide"
            >
              {svc.sub}
            </p>

            {/* navigate button */}
            <a
              ref={btnRef}
              href={svc.url}
              className="mt-9 inline-flex items-center gap-3 group w-fit no-underline"
            >
              <span className="glass-shard px-7 py-3 text-[0.72rem] font-bold tracking-[0.2em] uppercase text-black/80">
                Перейти
              </span>
              <span
                className="glass-circle w-10 h-10 rounded-full flex items-center justify-center text-sm
                           transition-transform duration-300 group-hover:translate-x-1.5"
              >
                →
              </span>
            </a>
          </div>

          {/* ── right nav panel ── */}
          <aside
            className="hidden md:flex flex-col justify-center w-64 lg:w-72 xl:w-80
                       border-l border-black/[0.05] glass-panel px-7"
          >
            <p className="text-[0.58rem] font-bold tracking-[0.3em] text-black/30 uppercase mb-7">
              Сервисы
            </p>

            <nav className="flex flex-col gap-0.5">
              {SERVICES.map((s, i) => (
                <NavItem
                  key={s.id}
                  service={s}
                  isActive={i === active}
                  onClick={() => switchTo(i)}
                />
              ))}
            </nav>

            <div className="mt-10 pt-6 border-t border-black/[0.06]">
              <p className="text-[0.6rem] font-medium text-black/25 leading-relaxed">
                folder.su — единая точка входа<br />в сервисы проекта
              </p>
            </div>
          </aside>
        </div>

        {/* footer */}
        <footer className="flex items-center justify-between px-8 md:px-12 py-4 border-t border-black/[0.05]">
          <span className="text-[0.6rem] text-black/25 font-medium">© folder.su — 2025</span>
          <span className="text-[0.6rem] font-mono text-black/25">folder.su{svc.url}</span>
        </footer>
      </div>
    </>
  )
}

// ── nav item ──────────────────────────────────────────────
function NavItem({
  service, isActive, onClick
}: {
  service: typeof SERVICES[0]; isActive: boolean; onClick: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)

  const enter = () => {
    if (!isActive) gsap.to(ref.current, { x: 5, duration: 0.18, ease: 'power2.out' })
  }
  const leave = () => gsap.to(ref.current, { x: 0, duration: 0.28, ease: 'power2.out' })

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="relative w-full text-left px-3 py-3.5 rounded-lg transition-colors"
      style={{
        background: isActive ? 'rgba(0,0,0,0.04)' : 'transparent',
      }}
    >
      {isActive && (
        <span
          className="absolute left-0 top-1/2 w-0.5 h-4 bg-black rounded-full"
          style={{ transform: 'translateY(-50%)' }}
        />
      )}
      <div className="flex items-baseline gap-3 pl-2">
        <span className="text-[0.58rem] font-bold text-black/30 w-5 shrink-0">{service.num}</span>
        <div>
          <p
            className="text-sm font-bold leading-snug transition-colors duration-200"
            style={{ color: isActive ? '#0d0d0d' : '#aaa' }}
          >
            {service.label}
          </p>
          <p
            className="text-[0.65rem] font-normal leading-snug transition-all duration-200"
            style={{
              color: '#999',
              maxHeight: isActive ? 20 : 0,
              overflow: 'hidden',
              opacity: isActive ? 1 : 0,
              marginTop: isActive ? 2 : 0,
            }}
          >
            {service.sub}
          </p>
        </div>
      </div>
    </button>
  )
}
