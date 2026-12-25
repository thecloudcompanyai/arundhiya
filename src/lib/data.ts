export interface IngredientCategory {
  id: string;
  name: string;
  headline: string;
  color: string;
  colorLight: string;
  description: string;
  items: string[];
  heroImage: string;
  cardImage: string;
}

export const CATEGORIES: IngredientCategory[] = [
  {
    id: 'spices',
    name: 'SPICES',
    headline: 'SPICES',
    color: '#48152F',
    colorLight: '#6B2347',
    description:
      'Whole and ground spices sourced directly from certified farms across India.',
    items: ['Turmeric', 'Red Chilli', 'Coriander', 'Black Pepper', 'Cumin', 'Cinnamon'],
    heroImage: '/spices.webp',
    cardImage: '/spices.webp',
  },
  {
    id: 'fruit-powders',
    name: 'FRUIT POWDERS',
    headline: 'FRUIT POWDERS',
    color: '#B95D22',
    colorLight: '#D6773A',
    description:
      'Spray-dried fruit powders that retain the flavour, colour and nutrition of the source fruit.',
    items: ['Mango', 'Strawberry', 'Banana', 'Pomegranate', 'Amla', 'Papaya'],
    heroImage: '/fruit-powders.webp',
    cardImage: '/fruit-powders.webp',
  },
  {
    id: 'natural-colours',
    name: 'NATURAL COLOURS',
    headline: 'NATURAL COLOURS',
    color: '#54265F',
    colorLight: '#7A3C8A',
    description:
      'Plant-derived food colours for clean-label beverage, confectionery and dairy applications.',
    items: ['Beetroot Red', 'Turmeric Yellow', 'Paprika Orange', 'Butterfly Pea Blue', 'Spinach Green', 'Hibiscus'],
    heroImage: '/natural-colours.webp',
    cardImage: '/natural-colours.webp',
  },
  {
    id: 'vegetable-powders',
    name: 'VEGETABLE POWDERS',
    headline: 'VEGETABLE POWDERS',
    color: '#315C30',
    colorLight: '#4A7C48',
    description:
      'Dehydrated and spray-dried vegetable powders for soups, seasonings and health foods.',
    items: ['Beetroot', 'Carrot', 'Spinach', 'Tomato', 'Pumpkin', 'Moringa'],
    heroImage: '/vegetable-powders.webp',
    cardImage: '/vegetable-powders.webp',
  },
  {
    id: 'essential-oils',
    name: 'ESSENTIAL OILS',
    headline: 'ESSENTIAL OILS',
    color: '#075D56',
    colorLight: '#0A7D74',
    description:
      'Steam-distilled essential oils and aromatics for food, flavour and personal-care brands.',
    items: ['Eucalyptus', 'Lemongrass', 'Lavender', 'Peppermint', 'Citronella', 'Clove'],
    heroImage: '/essential-oils.webp',
    cardImage: '/essential-oils.webp',
  },
  {
    id: 'herbal-extracts',
    name: 'HERBAL EXTRACTS',
    headline: 'HERBAL EXTRACTS',
    color: '#173D27',
    colorLight: '#25573A',
    description:
      'Standardised herbal extracts backed by traceability from farm to formulation.',
    items: ['Moringa', 'Amla', 'Ashwagandha', 'Tulsi', 'Neem', 'Hibiscus'],
    heroImage: '/herbal-extracts.webp',
    cardImage: '/herbal-extracts.webp',
  },
];
