'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const Lottie = dynamic(() => import('lottie-react'), { ssr: false })

interface LottieAnimationProps {
  /** URL to a Lottie JSON file */
  src?: string
  /** Inline Lottie animation data object */
  animationData?: object
  className?: string
  loop?: boolean
}

/**
 * Lottie animation component.
 *
 * Usage with a URL (e.g., from IconScout or LottieFiles):
 *   <LottieAnimation src="https://iconscout.com/lottie/your-animation.json" className="w-64 h-64" />
 *
 * Usage with inline JSON data:
 *   <LottieAnimation animationData={myAnimationData} className="w-64 h-64" />
 *
 * Place purchased Lottie JSON files in /public/lottie/ and reference as:
 *   <LottieAnimation src="/lottie/ai-workflow.json" className="w-64 h-64" />
 */
export function LottieAnimation({
  src,
  animationData: initialData,
  className = '',
  loop = true,
}: LottieAnimationProps) {
  const [animationData, setAnimationData] = useState<object | null>(
    initialData || null,
  )

  useEffect(() => {
    if (src && !initialData) {
      fetch(src)
        .then((res) => {
          if (!res.ok) throw new Error('Failed to load animation')
          return res.json()
        })
        .then(setAnimationData)
        .catch(() => {
          // Gracefully degrade — render nothing if animation fails to load
        })
    }
  }, [src, initialData])

  if (!animationData) return null

  return <Lottie animationData={animationData} loop={loop} className={className} />
}
