import { Food } from '@/types/game'

export async function loadLevelFoods(levelNum: number): Promise<Food[]> {
  try {
    const response = await fetch(`/datas/${levelNum}seviye/_foods.json`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const levelFoods = await response.json()
    console.log(`${levelNum}. seviye için yüklenen besinler:`, levelFoods)
    
    const correctedFoods = levelFoods.map((food: any) => ({
      ...food,
      image: food.image.replace('./datas/', '/datas/')
    }))
    
    return correctedFoods
  } catch (error) {
    console.error(`${levelNum}. seviye için besinler yüklenemedi:`, error)
    return createDefaultFoods(levelNum)
  }
}

export function createDefaultFoods(levelNum: number): Food[] {
  console.warn(`${levelNum}. seviye için varsayılan besinler oluşturuluyor.`)
  
  const defaultFoods: Food[] = [
    {
      id: 1,
      name: "Elma",
      image: "/datas/images/elma.png",
      healthy: true,
      message: "Harika bir seçim! Elma lif bakımından zengindir ve bağışıklık sistemini güçlendirir!"
    },
    {
      id: 2,
      name: "Muz",
      image: "/datas/images/muz.png",
      healthy: true,
      message: "Süper! Muz potasyum ve enerji kaynağıdır, spor yapanlar için mükemmeldir."
    },
    {
      id: 3,
      name: "Brokoli",
      image: "/datas/1seviye/Brokoli.webp",
      healthy: true,
      message: "Mükemmel! Brokoli vitamin ve mineral deposudur, sağlığın için çok faydalı."
    },
    {
      id: 4,
      name: "Ispanak",
      image: "/datas/1seviye/Ispanak.webp",
      healthy: true,
      message: "Harika! Ispanak demir ve folik asit açısından zengindir."
    },
    {
      id: 5,
      name: "Cips",
      image: "/datas/images/cips.png",
      healthy: false,
      message: "Dikkat! Cips çok fazla yağ ve tuz içerir, sağlığına zarar verebilir."
    },
    {
      id: 6,
      name: "Kola",
      image: "/datas/images/kola.png",
      healthy: false,
      message: "Olmaz! Kola çok fazla şeker içerir, dişlerine zarar verir ve kilo almanı sağlar."
    },
    {
      id: 7,
      name: "Süt",
      image: "/datas/images/sut.png",
      healthy: true,
      message: "Harika! Süt kalsiyum ve protein kaynağıdır, kemiklerin için çok faydalı."
    },
    {
      id: 8,
      name: "Yoğurt",
      image: "/datas/images/yogurt.png",
      healthy: true,
      message: "Süper! Yoğurt probiyotik açısından zengindir, sindirim sistemin için faydalı."
    }
  ]
  
  const foodCount = Math.min(4 + Math.floor(levelNum / 2), defaultFoods.length)
  return defaultFoods.slice(0, foodCount)
} 