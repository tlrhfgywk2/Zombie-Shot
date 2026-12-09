export function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const items = [...values];
  for (let i = items.length - 1; i > 0; i--) {
    const index = Math.floor(random() * (i + 1));
    [items[i], items[index]] = [items[index]!, items[i]!];
  }
  return items;
}
