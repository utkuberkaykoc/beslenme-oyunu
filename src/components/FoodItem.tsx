'use client'

import { useState } from 'react'
import { Food } from '@/types/game'
import Image from 'next/image'

interface FoodItemProps {
  food: Food
  onSelect: (food: Food) => void
}

export default function FoodItem({ food, onSelect }: FoodItemProps) {
  const [imageError, setImageError] = useState(false)

  const handleClick = () => {
    onSelect(food)
  }

  const handleImageError = () => {
    setImageError(true)
  }

  const isLongName = food.name.length > 10

  return (
    <div 
      className="food-item"
      onClick={handleClick}
      style={{ animation: `float ${2 + Math.random()}s infinite` }}
    >
      <Image
        src={imageError ? "/datas/images/default-food.jpg" : food.image}
        alt={food.name}
        width={80}
        height={60}
        onError={handleImageError}
        style={{ width: '90%', height: '70%', objectFit: 'contain' }}
      />
      <div className="food-name-container">
        <div className={`food-name-scroll ${!isLongName ? 'no-scroll' : ''}`}>
          <span className="food-name-text">{food.name}</span>
          {isLongName && <span className="food-name-text">{food.name}</span>}
        </div>
      </div>
    </div>
  )
} 