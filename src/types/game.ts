export interface Food {
  id: number
  name: string
  image: string
  healthy: boolean
  message: string
}

export interface Feedback {
  message: string
  isPositive: boolean
  visible: boolean
}

export interface GameState {
  score: number
  level: number
  cartFoods: Food[]
  selectedFoods: Food[]
  feedback: Feedback
  isLevelButtonDisabled: boolean
} 