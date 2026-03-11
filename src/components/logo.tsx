/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'

export function VroicLogo({ className = '', size = 'default' }: { className?: string; size?: 'sm' | 'default' | 'lg' }) {
  const sizes = {
    sm: 30,
    default: 38,
    lg: 46,
  }
  const px = sizes[size]

  return (
    <Link href="/" className={`flex items-center ${className}`}>
      <div
        className="rounded-[8px] flex items-center justify-center shrink-0 overflow-hidden"
        style={{ width: px, height: px }}
      >
        <img
          src="/vroic-logo-light.svg"
          alt="vroic"
          className="w-full h-full object-contain"
        />
      </div>
    </Link>
  )
}
