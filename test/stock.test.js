import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

  it('stock disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })

  it('stock insuffisant', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })

  it('quantite exactement disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('produit inconnu', () => {
    expect(() => verifierStock(stock, 'FAUX', 1)).toThrow('Produit inconnu')
  })

  it.each([0, -1, 1.5])('quantite invalide %s', (quantite) => {
    expect(() => verifierStock(stock, 'TSHIRT-01', quantite)).toThrow('Quantité invalide')
  })
})