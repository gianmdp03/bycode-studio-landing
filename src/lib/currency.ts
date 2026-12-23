const integerFormatter = new Intl.NumberFormat('es-AR', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export function formatAmount(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`Importe inválido para formatear: ${String(amount)}`);
  }

  return `$ ${integerFormatter.format(Math.round(amount))}`;
}

export function formatRange(min: number, max: number): string {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < min) {
    throw new RangeError(`Rango inválido: [${String(min)}, ${String(max)}]`);
  }

  const minStr = integerFormatter.format(Math.round(min));
  const maxStr = integerFormatter.format(Math.round(max));

  return min === max ? `$ ${minStr}` : `$ ${minStr} – ${maxStr}`;
}
