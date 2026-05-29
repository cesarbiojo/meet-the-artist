export interface Artwork {
  id: string;
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  price?: number; // EUR — undefined = not for sale
  available: boolean;
  image: string;
  collectionId: string;
}

export interface Collection {
  id: string;
  name: string;
  statement: string;
  artworks: Artwork[];
}

export const collections: Collection[] = [
  {
    id: 'susanna',
    name: 'Susanna 2.0',
    statement: '"A series revisiting the biblical figure of Susanna — voyeurism, judgment, and the gaze reimagined through contemporary eyes."',
    artworks: [
      { id: 's-01', title: 'Susanna 2.0, I',   year: 2020, medium: 'Oil on canvas', dimensions: '100 × 100 cm', available: false,                collectionId: 'susanna', image: '/artworks/susanna/01.jpg' },
      { id: 's-02', title: 'Susanna 2.0, II',  year: 2020, medium: 'Oil on canvas', dimensions: '50 × 50 cm',   available: true,  price: 2200,   collectionId: 'susanna', image: '/artworks/susanna/02.jpg' },
      { id: 's-03', title: 'Susanna 2.0, III', year: 2020, medium: 'Oil on canvas', dimensions: '50 × 50 cm',   available: true,  price: 2200,   collectionId: 'susanna', image: '/artworks/susanna/03.jpg' },
      { id: 's-04', title: 'Susanna 2.0, IV',  year: 2020, medium: 'Oil on canvas', dimensions: '50 × 50 cm',   available: false,                collectionId: 'susanna', image: '/artworks/susanna/04.jpg' },
      { id: 's-05', title: 'Susanna 2.0, V',   year: 2020, medium: 'Oil on canvas', dimensions: '50 × 50 cm',   available: true,  price: 2200,   collectionId: 'susanna', image: '/artworks/susanna/05.jpg' },
      { id: 's-06', title: 'Susanna 2.0, VI',  year: 2020, medium: 'Oil on canvas', dimensions: '50 × 50 cm',   available: false,                collectionId: 'susanna', image: '/artworks/susanna/06.jpg' },
      { id: 's-07', title: 'Susanna 2.0, VII', year: 2020, medium: 'Oil on canvas', dimensions: '50 × 50 cm',   available: true,  price: 2400,   collectionId: 'susanna', image: '/artworks/susanna/07.jpg' },
      { id: 's-08', title: 'Susanna 2.0, VIII',year: 2020, medium: 'Oil on canvas', dimensions: '80 × 80 cm',   available: true,  price: 3500,   collectionId: 'susanna', image: '/artworks/susanna/08.jpg' },
      { id: 's-09', title: 'Susanna 2.0, IX',  year: 2020, medium: 'Oil on canvas', dimensions: '80 × 80 cm',   available: false,                collectionId: 'susanna', image: '/artworks/susanna/09.jpg' },
      { id: 's-10', title: 'Susanna 2.0, X',   year: 2020, medium: 'Oil on canvas', dimensions: '80 × 80 cm',   available: true,  price: 3800,   collectionId: 'susanna', image: '/artworks/susanna/10.jpg' },
      { id: 's-11', title: 'Susanna 2.0, XI',  year: 2020, medium: 'Oil on canvas', dimensions: '100 × 100 cm', available: false,                collectionId: 'susanna', image: '/artworks/susanna/11.jpg' },
      { id: 's-12', title: 'Susanna 2.0, XII', year: 2020, medium: 'Oil on canvas', dimensions: '46 × 38 cm',   available: true,  price: 1800,   collectionId: 'susanna', image: '/artworks/susanna/12.jpg' },
    ],
  },
  {
    id: 'susanavsthepeople',
    name: 'Susana vs the People',
    statement: '"A confrontation between the individual and the crowd — figures dissolving into or emerging from collective mass."',
    artworks: [
      { id: 'svtp-19', title: 'Susana vs the People, 19', year: 2024, medium: 'Oil on canvas', dimensions: '50 × 50 cm', available: true, price: 2800, collectionId: 'susanavsthepeople', image: '/artworks/susanavsthepeople/19.jpg' },
      { id: 'svtp-20', title: 'Susana vs the People, 20', year: 2024, medium: 'Oil on canvas', dimensions: '46 × 38 cm', available: true, price: 2200, collectionId: 'susanavsthepeople', image: '/artworks/susanavsthepeople/20.jpg' },
      { id: 'svtp-21', title: 'Susana vs the People, 21', year: 2024, medium: 'Oil on canvas', dimensions: '46 × 38 cm', available: true, price: 2200, collectionId: 'susanavsthepeople', image: '/artworks/susanavsthepeople/21.jpg' },
      { id: 'svtp-22', title: 'Susana vs the People, 22', year: 2024, medium: 'Oil on canvas', dimensions: '46 × 38 cm', available: true, price: 2200, collectionId: 'susanavsthepeople', image: '/artworks/susanavsthepeople/22.jpg' },
      { id: 'svtp-23', title: 'Susana vs the People, 23', year: 2024, medium: 'Oil on canvas', dimensions: '80 × 80 cm', available: true, price: 4500, collectionId: 'susanavsthepeople', image: '/artworks/susanavsthepeople/23.jpg' },
      { id: 'svtp-24', title: 'Susana vs the People, 24', year: 2024, medium: 'Oil on canvas', dimensions: '50 × 50 cm', available: true, price: 2800, collectionId: 'susanavsthepeople', image: '/artworks/susanavsthepeople/24.jpg' },
    ],
  },
];

export const allArtworks: Artwork[] = collections.flatMap((c) => c.artworks);

export function getArtwork(id: string): Artwork | undefined {
  return allArtworks.find((a) => a.id === id);
}

export function getCollection(id: string): Collection | undefined {
  return collections.find((c) => c.id === id);
}
