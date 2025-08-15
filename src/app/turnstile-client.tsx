"use client"

import { useEffect } from "react"

declare global {
    interface Window {
      turnstile?: any
      onloadTurnstileCallback?: () => void
    }
  }
  

const TurnstileClient = () => {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback"]'
    )

    if (existingScript) return // Avoid loading twice

    const script = document.createElement("script")
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback"
    script.async = true
    script.defer = true

    document.body.appendChild(script)

    // Optional: re-render Turnstile after script loads
    window.onloadTurnstileCallback = () => {
      const containers = document.querySelectorAll(".cf-turnstile")
      containers.forEach((el) => {
        if (el && window.turnstile) {
          window.turnstile.render(el)
        }
      })
    }
  }, [])

  return null
}

export default TurnstileClient
