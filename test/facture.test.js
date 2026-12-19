import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

const panierRef = [
  { prix: 20, quantite: 2 },
  { prix: 15, quantite: 1 }
]

describe('calculerFacture', () => {
  it('calcule la facture sans option', () => {
    expect(calculerFacture(panierRef)).toEqual({
      sousTotal: 55,
      apresRemise: 55,
      frais: 0,
      total: 55
    })
  })

  it('applique le code MOINS5', () => {
    expect(calculerFacture(panierRef, { code: 'MOINS5' })).toEqual({
      sousTotal: 55,
      apresRemise: 50,
      frais: 0,
      total: 50
    })
  })

  it('applique le code BIENVENUE10 et recalcule les frais après remise', () => {
    expect(calculerFacture(panierRef, { code: 'BIENVENUE10' })).toEqual({
      sousTotal: 55,
      apresRemise: 49.5,
      frais: 4.9,
      total: 54.4
    })
  })

  it('facture la livraison express', () => {
    expect(calculerFacture(panierRef, { express: true })).toEqual({
      sousTotal: 55,
      apresRemise: 55,
      frais: 9.9,
      total: 64.9
    })
  })

  it('calcule la facture pour un panier vide', () => {
    expect(calculerFacture([])).toEqual({
      sousTotal: 0,
      apresRemise: 0,
      frais: 4.9,
      total: 4.9
    })
  })
})
