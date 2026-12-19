import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('applique une remise de 10 %', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
  })

  it('retire 5 euros', () => {
    expect(appliquerCodePromo(50, 'MOINS5')).toBe(45)
  })

  it('ne descend pas sous zero', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('refuse un code invalide', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('refuse un montant negatif', () => {
    expect(() => appliquerCodePromo(-5, 'MOINS5')).toThrow('Montant invalide')
  })

  it('refuse un montant non numerique', () => {
    expect(() => appliquerCodePromo('abc', 'MOINS5')).toThrow('Montant invalide')
  })
})