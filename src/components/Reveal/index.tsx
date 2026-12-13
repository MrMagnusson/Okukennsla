'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Kaflar með `data-reveal` renna mjúklega inn þegar skrollað er að þeim, aðeins einu sinni.
 * Án JavaScript eða ef slökkt er á hreyfingum sjást þeir strax (sjá globals.css).
 */
export const RevealOnScroll = () => {
  const pathname = usePathname()
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Líka það sem er fyrir ofan skjáinn (t.d. ef síðan opnast neðarlega)
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
  return null
}
