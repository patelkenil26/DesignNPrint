import { productCategories } from '@/data/categories';

/**
 * Products grouped by category (A–Z inside each group), in the order the navbar menus show them.
 * Anything not listed in a category still gets a place under "More".
 */
export function groupProductsByCategory<Product extends { slug: string; name: string }>(products: readonly Product[]) {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  const groups = productCategories.map((category) => ({
    id: category.id,
    name: category.name,
    accent: category.accent,
    items: category.productSlugs.flatMap((slug) => bySlug.get(slug) ?? []).sort((a, b) => a.name.localeCompare(b.name, 'en')),
  }));
  const grouped = new Set(groups.flatMap((group) => group.items.map((item) => item.slug)));
  const leftovers = products.filter((product) => !grouped.has(product.slug));
  return leftovers.length ? [...groups, { id: 'more', name: 'More', accent: 'yellow' as const, items: leftovers }] : groups;
}
