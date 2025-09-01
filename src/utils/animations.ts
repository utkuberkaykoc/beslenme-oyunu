export function createFallingConfetti() {
  const confettiCount = 50
  const colors = [
    "#f44336", "#e91e63", "#9c27b0", "#673ab7", "#3f51b5",
    "#2196f3", "#03a9f4", "#00bcd4", "#009688", "#4CAF50",
    "#8BC34A", "#CDDC39", "#FFEB3B", "#FFC107", "#FF9800", "#FF5722"
  ]

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div")
    confetti.className = "confetti"
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    confetti.style.left = Math.random() * 100 + "vw"
    confetti.style.top = -20 + "px"
    confetti.style.transform = "rotate(" + Math.random() * 360 + "deg)"

    document.body.appendChild(confetti)

    const animationDuration = 2 + Math.random() * 3
    const fallDistance = 100 + Math.random() * 10

    confetti.animate(
      [
        { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
        {
          transform: `translateY(${fallDistance}vh) rotate(${720 + Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: animationDuration * 1000,
        easing: "cubic-bezier(0, .9, .57, 1)",
        fill: "forwards",
      }
    )

    setTimeout(() => {
      if (confetti.parentNode) {
        confetti.parentNode.removeChild(confetti)
      }
    }, animationDuration * 1000)
  }
}

export function shakeElement(element: Element | null) {
  if (!element) return
  
  const htmlElement = element as HTMLElement
  htmlElement.style.animation = "shake 0.5s"
  setTimeout(() => {
    if (htmlElement) {
      htmlElement.style.animation = ""
    }
  }, 500)
} 