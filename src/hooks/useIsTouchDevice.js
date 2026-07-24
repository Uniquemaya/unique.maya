import { useEffect, useState } from 'react'

export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(pointer: fine)').matches
      : false,
  )

  useEffect(() => {
    const mql = window.matchMedia('(pointer: fine)')
    const onChange = (e) => setIsTouch(!e.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return isTouch
}
