import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('retire 10 % avec BIENVENUE10', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBeCloseTo(90)
  })

  it('retire 5 € avec MOINS5', () => {
    expect(appliquerCodePromo(50, 'MOINS5')).toBe(45)
  })

  it('ne descend pas sous 0 € avec MOINS5', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('rejette un code promo inconnu', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('rejette un montant négatif', () => {
    expect(() => appliquerCodePromo(-10, 'BIENVENUE10')).toThrow('Montant invalide')
  })

  it('rejette un montant non numérique', () => {
    expect(() => appliquerCodePromo('abc', 'BIENVENUE10')).toThrow('Montant invalide')
  })
})
