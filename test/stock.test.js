import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

describe('verifierStock', () => {
  it('renvoie true si la quantité demandée est disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })

  it('renvoie true si la quantité demandée est égale au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('renvoie false si la quantité demandée dépasse le stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('lève une erreur pour un produit inconnu', () => {
    expect(() => verifierStock(stock, 'CASQUETTE-03', 1)).toThrow('Produit inconnu')
  })

  it('lève une erreur pour une quantité nulle, négative ou décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', -1)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })
})
