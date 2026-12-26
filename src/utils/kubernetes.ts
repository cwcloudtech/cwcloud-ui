export const getUniqueNamespaces = (list: any[]) => {
  const uniqueNamespaces = new Set<string>();
  list.forEach((item) => {
    uniqueNamespaces.add(item.namespace);
  });

  return Array.from(uniqueNamespaces);
}
