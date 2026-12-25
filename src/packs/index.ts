import type { GamePack } from '../types/game'
import { indiaJhatpatHindiPack } from './indiaJhatpatPack'
import { indiaJhatpatHinglishPack } from './indiaJhatpatHinglishPack'

export const AVAILABLE_PACKS: GamePack[] = [
  indiaJhatpatHindiPack,
  indiaJhatpatHinglishPack,
]

export function getDefaultPack(): GamePack {
  return indiaJhatpatHindiPack
}

export function getPackById(id: string): GamePack {
  return AVAILABLE_PACKS.find((p) => p.id === id) ?? indiaJhatpatHindiPack
}
