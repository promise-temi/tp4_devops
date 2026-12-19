import { describe, it, expect } from 'vitest'
import { calculerTotal } from '../src/panier.js'

describe('calculerTotal', () => {
  it('calcule le total du panier', () => {
    expect(calculerTotal([
      { prix: 10, quantite: 2 },
      { prix: 5, quantite: 1 }
    ])).toBe(25)
  })

  it('renvoie 0 pour un panier vide', () => {
    expect(calculerTotal([])).toBe(0)
  })
})