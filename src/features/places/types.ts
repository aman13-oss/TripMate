export type PlaceCategory =
  | 'hotel'
  | 'restaurant'
  | 'cafe'
  | 'attraction'
  | 'park'
  | 'museum';

export type CategoryFilter = 'all' | PlaceCategory;

export interface ExplorePlace {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
}
