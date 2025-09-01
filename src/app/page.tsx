'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import FoodItem from '@/components/FoodItem'
import CartItem from '@/components/CartItem'
import { Food, GameState } from '@/types/game'
import { loadLevelFoods, createDefaultFoods } from '@/utils/gameUtils'
import { createFallingConfetti, shakeElement } from '@/utils/animations'

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    level: 1,
    cartFoods: [],
    selectedFoods: [],
    feedback: { message: '', isPositive: false, visible: false },
    isLevelButtonDisabled: false
  })

  const [sounds, setSounds] = useState<{
    healthy: HTMLAudioElement | null
    unhealthy: HTMLAudioElement | null
  }>({ healthy: null, unhealthy: null })

  const feedbackTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const healthySound = new Audio('/datas/images/true.mp3')
    const unhealthySound = new Audio('/datas/images/false.mp3')
    setSounds({ healthy: healthySound, unhealthy: unhealthySound })
  }, [])

  const updateGameState = useCallback((updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }))
  }, [])

  const setFeedbackTimeout = useCallback((duration: number) => {
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current)
    }
    
    feedbackTimeoutRef.current = setTimeout(() => {
      updateGameState({
        feedback: { message: '', isPositive: false, visible: false }
      })
      feedbackTimeoutRef.current = null
    }, duration)
  }, [updateGameState])

  const resetGame = useCallback(() => {
    setGameState({
      score: 0,
      level: 1,
      cartFoods: [],
      selectedFoods: [],
      feedback: { message: '', isPositive: false, visible: false },
      isLevelButtonDisabled: false
    })
    startLevel(1)
  }, [])

  const startLevel = useCallback(async (levelNum: number) => {
    console.log(`${levelNum}. seviye başlatılıyor...`)
    
    try {
      const levelFoods = await loadLevelFoods(levelNum)
      const shuffledFoods = [...levelFoods].sort(() => 0.5 - Math.random())
      
      updateGameState({
        selectedFoods: shuffledFoods,
        level: levelNum
      })
    } catch (error) {
      console.error('Seviye yüklenirken hata:', error)
      const defaultFoods = createDefaultFoods(levelNum)
      updateGameState({
        selectedFoods: defaultFoods,
        level: levelNum
      })
    }
  }, [updateGameState])

  const selectFood = useCallback((food: Food) => {
    if (food.healthy) {
      const newCartFoods = [...gameState.cartFoods, food]
      const newSelectedFoods = gameState.selectedFoods.filter(item => item.id !== food.id)
      const newScore = gameState.score + 10
      
      updateGameState({
        cartFoods: newCartFoods,
        selectedFoods: newSelectedFoods,
        score: newScore,
        feedback: {
          message: food.message,
          isPositive: true,
          visible: true
        }
      })

      if (sounds.healthy) {
        sounds.healthy.currentTime = 0
        sounds.healthy.play()
      }

      createFallingConfetti()
    } else {
      const newScore = gameState.score - 5
      
      updateGameState({
        score: newScore,
        feedback: {
          message: food.message,
          isPositive: false,
          visible: true
        }
      })

      if (sounds.unhealthy) {
        sounds.unhealthy.currentTime = 0
        sounds.unhealthy.play()
      }

      shakeElement(document.querySelector('.cart-area'))
    }

    setFeedbackTimeout(5000)
  }, [gameState, updateGameState, sounds, setFeedbackTimeout])

  const goToNextLevel = useCallback(() => {
    const maxLevel = 10
    const healthyFoodsLeft = gameState.selectedFoods.some(food => food.healthy)

    if (gameState.level >= maxLevel) {
      updateGameState({
        feedback: {
          message: 'Tebrikler! Tüm alışverişi başarıyla tamamladın!',
          isPositive: true,
          visible: true
        },
        isLevelButtonDisabled: true
      })
      createFallingConfetti()
      return
    }

    if (healthyFoodsLeft) {
      updateGameState({
        feedback: {
          message: 'Raflarda hala sağlıklı ürünler var! Önce onları sepetine ekle.',
          isPositive: false,
          visible: true
        }
      })
      return
    }

    const nextLevel = gameState.level + 1
    startLevel(nextLevel)
    
    updateGameState({
      feedback: {
        message: `Tebrikler! Seviye ${nextLevel}'e yükseldin!`,
        isPositive: true,
        visible: true
      }
    })
    
    createFallingConfetti()

    setFeedbackTimeout(3000)
  }, [gameState, updateGameState, startLevel, setFeedbackTimeout])

  useEffect(() => {
    startLevel(1)
  }, [startLevel])

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        clearTimeout(feedbackTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="main-container">
      <div className="game-content">
        <div className="game-instructions">
          <p>
            Market rafından sağlıklı besinleri seçip sepete ekle! Bir besini
            seçmek için üzerine tıkla. Sağlıklı besinler +10 puan, sağlıksız
            besinler -5 puan!
          </p>
        </div>

        <div className="game-grid">
          <div className="left-panel">
            <div className="score-display">
              Puan: {gameState.score}
            </div>
            <div className={`feedback ${gameState.feedback.visible ? 'visible' : ''} ${gameState.feedback.isPositive ? 'positive' : 'negative'}`}>
              {gameState.feedback.message}
            </div>
          </div>

          <div className="market-container">
            <div className="market-header">Market Rafı</div>
            <div className="market-shelf">
              {gameState.selectedFoods.map((food) => (
                <FoodItem
                  key={food.id}
                  food={food}
                  onSelect={selectFood}
                />
              ))}
            </div>
          </div>

          <div className="right-panel">
            <div className="cart-area">
              <div className="cart-handle"></div>
              <div className="cart-title">Alışveriş Sepetim</div>
              <div className="cart-items">
                {gameState.cartFoods.map((food, index) => (
                  <CartItem key={`${food.id}-${index}`} food={food} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="controls-panel">
        <button 
          className="reset-button"
          onClick={resetGame}
        >
          Oyunu Sıfırla
        </button>
        <button 
          className="level-button"
          onClick={goToNextLevel}
          disabled={gameState.isLevelButtonDisabled}
        >
          Sonraki Seviye
        </button>
      </div>
    </div>
  )
} 