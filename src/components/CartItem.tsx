'use client'

import { useState } from 'react'
import { Food } from '@/types/game'
import Image from 'next/image'

interface CartItemProps {
  food: Food
}

export default function CartItem({ food }: CartItemProps) {
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  const isLongName = food.name.length > 10

  return (
    <div className="food-item">
      <Image
        src={imageError ? "/datas/images/default-food.jpg" : food.image}
        alt={food.name}
        width={70}
        height={50}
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