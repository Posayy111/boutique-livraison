export function appliquerCodePromo (montant, code) {
  if (typeof montant !== 'number' || Number.isNaN(montant) || montant < 0) {
    throw new Error('Montant invalide')
  }
  if (code === 'BIENVENUE10') {
    return montant * 0.9
  }
  if (code === 'MOINS5') {
    return Math.max(montant - 5, 0)
  }
  throw new Error('Code promo invalide')
}
