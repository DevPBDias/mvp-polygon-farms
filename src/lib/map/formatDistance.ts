export function formatDistance(kilometers: number) {
  return kilometers.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
