/**
 * Santa Teresa ATV rental survey (/santa-teresa-atv-rental-survey): market data, not our own rates (those live in site.ts).
 *
 * Source: a WhatsApp price check of 19 rental shops in Santa Teresa, Mal País and
 * Montezuma on 9 December 2026 (marketing/outreach/operator-ranking-2026-12.md).
 * The request was the same for every shop: 2 automatic quads, 27 Dec 2026 to 3 Jan 2027
 * (7 days), delivered to Mal País. Per-day figures are each quote's total divided by
 * 7 days and 2 quads, before the 13% tax unless noted.
 *
 * Shops are never named (operators are competitors or supply partners). Update this
 * file, and `checkedOn`, after each new price check.
 */

export const priceCheck = {
  checkedOn: '2026-12-09',
  checkedOnLabel: 'December 9, 2026',
  season: 'High season, Christmas and New Year week',
  request: '2 automatic quads for 7 days (Dec 27 to Jan 3), delivered to Mal País',
  shopsAsked: 19,
  shopsWithQuads: 8,
  shopsMotorbikesOnly: 1,
  shopsFull: 9,
  shopsNoReply: 1,
  repliedWithin10Min: 11,
};

export interface Quote {
  shop: string;
  quad: string;
  transmission: string;
  perDay: number;
  taxNote: string;
}

export const quotes: Quote[] = [
  { shop: 'Shop A', quad: '300cc', transmission: 'Automatic', perDay: 80, taxNote: 'Not stated' },
  { shop: 'Shop B', quad: 'Kymco 300cc', transmission: 'Automatic', perDay: 90, taxNote: 'Not stated' },
  { shop: 'Shop B', quad: 'Honda TRX 420cc', transmission: 'Not confirmed', perDay: 100, taxNote: 'Not stated' },
  { shop: 'Shop C', quad: 'Not specified', transmission: 'Not confirmed', perDay: 80, taxNote: 'Quoted with 13% tax ($90.40)' },
  { shop: 'Shop D', quad: 'Not specified', transmission: 'Not confirmed', perDay: 90, taxNote: 'Not stated' },
  { shop: 'Shop E', quad: 'Honda 520cc', transmission: 'Not confirmed', perDay: 90, taxNote: 'Not stated' },
  { shop: 'Shop F', quad: 'Kymco MXU 300cc', transmission: 'Automatic', perDay: 70, taxNote: 'Not stated' },
  { shop: 'Shop G', quad: 'Honda', transmission: 'Semi-automatic', perDay: 107, taxNote: 'Not stated' },
  { shop: 'Shop H', quad: '420cc', transmission: 'Semi-automatic', perDay: 80, taxNote: 'Not stated' },
];

const sorted = quotes.map((q) => q.perDay).sort((a, b) => a - b);
export const marketLow = sorted[0];
export const marketHigh = sorted[sorted.length - 1];
export const marketMedian = sorted[Math.floor(sorted.length / 2)];
export const quotesWithTax = quotes.filter((q) => q.taxNote.startsWith('Quoted with')).length;
export const shopsQuoting = new Set(quotes.map((q) => q.shop)).size;
