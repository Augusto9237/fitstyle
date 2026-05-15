import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    
    // Check initially in a microtask or just let the initial state handle it, but we need to run it once
    queueMicrotask(() => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT))
    
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
