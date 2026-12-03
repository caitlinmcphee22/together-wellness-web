'use client'

import { useEffect, useState } from 'react'
import Weather from './Weather'

// Our Space only: the Mosman Park weather pop-up appears once the hero image has scrolled out of view.
export function OurSpaceWeather() {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('.tw-hero')
    if (!hero || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((es) => setPast(!es[0].isIntersecting))
    io.observe(hero)
    return () => io.disconnect()
  }, [])
  return <Weather show={past} />
}
