import Image from 'next/image'

type BrandLockupProps = {
  variant?: 'home' | 'tv' | 'mobile'
}

export function BrandLockup({ variant = 'tv' }: BrandLockupProps) {
  return (
    <div className={`brand-stack brand-lockup brand-lockup-${variant}`}>
      <a className="brand-mark-link" href="/" aria-label="BuzzBoard TV home">
        <Image
          className={`brand-logo-image ${
            variant === 'tv'
              ? 'h-32 md:h-36 w-auto max-w-none object-contain mix-blend-screen'
              : ''
          }`}
          src="/logo.png"
          alt="BuzzBoard TV neon logo"
          width={160}
          height={155}
          priority
        />
      </a>
      {variant !== 'tv' && (
        <span className="brand-slogan">Put Your Message on the Big Screen.</span>
      )}
    </div>
  )
}
