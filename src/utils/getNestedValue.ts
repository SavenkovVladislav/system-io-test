export function getNestedValue<T>(obj: T, path: string) {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
}