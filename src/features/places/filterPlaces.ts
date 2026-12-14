import type {
  ExplorePlace,
  CategoryFilter,
} from './types';

export function filterPlaces(
  places: ExplorePlace[],
  query: string,
  category: CategoryFilter,
): ExplorePlace[] {
  const search = query.trim().toLowerCase();

  return places.filter((place) => {
    const matchesName = place.name
      .toLowerCase()
      .includes(search);

    const matchesCategory =
      category === 'all' ||
      place.category === category;

    return matchesName && matchesCategory;
  });
}
