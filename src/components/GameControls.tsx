'use client'

interface GameControlsProps {
  score: number
  level: number
  isLevelButtonDisabled: boolean
  onReset: () => void
  onNextLevel: () => void
}

export default function GameControls({
  score,
  level,
  isLevelButtonDisabled,
  onReset,
  onNextLevel
}: GameControlsProps) {
  return (
    <div className="game-controls">
      <div className="score-display">
        Puan: <span>{score}</span>
      </div>
      <div className="button-container">
        <button className="reset-button" onClick={onReset}>
          Oyunu Sıfırla
        </button>
        <button 
          className="level-button" 
          onClick={onNextLevel}
          disabled={isLevelButtonDisabled}
        >
          Sonraki Seviye
        </button>
      </div>
    </div>
  )
} 