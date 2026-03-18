"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { CarouselApi } from "@/components/ui/carousel"

export function useCarouselAutoplay(delay = 4500) {
  const [api, setApi] = useState<CarouselApi>()
  const intervalRef = useRef<number | null>(null)

  const stopAutoplay = useCallback(() => {
    if (intervalRef.current === null) return

    window.clearInterval(intervalRef.current)
    intervalRef.current = null
  }, [])

  const startAutoplay = useCallback(() => {
    if (!api || intervalRef.current !== null) return

    intervalRef.current = window.setInterval(() => {
      api.scrollNext()
    }, delay)
  }, [api, delay])

  useEffect(() => {
    stopAutoplay()
    startAutoplay()

    return stopAutoplay
  }, [startAutoplay, stopAutoplay])

  useEffect(() => {
    if (!api) return

    const handlePointerDown = () => {
      stopAutoplay()
    }

    const handleSettle = () => {
      startAutoplay()
    }

    api.on("pointerDown", handlePointerDown)
    api.on("settle", handleSettle)

    return () => {
      api.off("pointerDown", handlePointerDown)
      api.off("settle", handleSettle)
    }
  }, [api, startAutoplay, stopAutoplay])

  return {
    setApi,
    startAutoplay,
    stopAutoplay,
  }
}
