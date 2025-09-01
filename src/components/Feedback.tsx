'use client'

import { Feedback as FeedbackType } from '@/types/game'

interface FeedbackProps {
  feedback: FeedbackType
}

export default function Feedback({ feedback }: FeedbackProps) {
  if (!feedback.visible) return null

  return (
    <div className={`feedback ${feedback.isPositive ? 'positive' : 'negative'} visible`}>
      {feedback.message}
    </div>
  )
} 