import { useEffect, useState } from 'react'

// Tiny demo-only loading hook that makes skeleton states visible without
// introducing a fake network layer into every page.
export function useDemoLoading(delay = 550) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return loading
}
