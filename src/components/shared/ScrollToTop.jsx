import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      return undefined
    }

    const targetId = hash.slice(1)
    const scrollToTarget = () => {
      const target = document.getElementById(targetId)
      if (!target) return false

      target.scrollIntoView({ block: "start", behavior: "instant" })
      return true
    }

    if (scrollToTarget()) return undefined

    const root = document.getElementById("main-content") ?? document.body
    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect()
    })
    observer.observe(root, { childList: true, subtree: true })

    const timeoutId = window.setTimeout(() => observer.disconnect(), 5000)
    return () => {
      observer.disconnect()
      window.clearTimeout(timeoutId)
    }
  }, [pathname, hash])

  return null
}
