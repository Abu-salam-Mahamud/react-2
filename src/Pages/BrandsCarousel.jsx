import React, { useRef, useEffect } from 'react'
import amazon from '../assets/brands/amazon.png'
import amazon_vector from '../assets/brands/amazon_vector.png'
import casio from '../assets/brands/casio.png'
import moonstar from '../assets/brands/moonstar.png'
import randstad from '../assets/brands/randstad.png'
import startPeople from '../assets/brands/start-people 1.png'
import start from '../assets/brands/start.png'

const images = [amazon, amazon_vector, casio, moonstar, randstad, startPeople, start]

export default function BrandsCarousel() {
  const scrollerRef = useRef(null)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    let rafId
    const speed = 0.5 

    function step() {
      const max = el.scrollWidth - el.clientWidth
      if (el.scrollLeft >= max) {
        el.scrollLeft = 0
      } else {
        el.scrollLeft = el.scrollLeft + speed
      }
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
  <section className="py-8 sm:py-10 px-2 sm:px-4 border-b border-dashed border-gray-300 dark:border-gray-600 mb-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-4 sm:mb-6">We've helped thousands of sales teams</h2>

        <div
          ref={scrollerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar px-4 py-4 touch-pan-x"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
          {images.map((src, i) => (
            <div
              key={i}
              className="shrink-0 w-28 sm:w-36 md:w-44 lg:w-56 h-12 sm:h-16 md:h-20 lg:h-24 flex items-center justify-center bg-transparent shadow-none"
            >
              <img src={src} alt={`brand-${i}`} className="max-w-full max-h-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


