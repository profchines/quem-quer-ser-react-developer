export const prizes = [
  100,
  500,
  1000,
  2000,
  5000,
  10000,
  20000,
  50000,
  100000,
  250000,
  500000,
  1000000,
];

export const checkpoints = [1000, 20000, 100000];

export function formatMoney(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}
