export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: 'signature' | 'ritual';
  notes: string;
  weight: string;
  burnTime: string;
  price: number;
  visual: 'plate' | 'match' | 'tray';
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'amber-cedar',
    code: 'No. 01',
    name: 'Amber & Atlas Cedar',
    category: 'signature',
    notes: 'Warm resinous amber · Atlas cedarwood · Smoked vanilla bean',
    weight: '220 g',
    burnTime: '55 hrs',
    price: 68,
    visual: 'plate',
  },
  {
    id: 'smoked-fig',
    code: 'No. 02',
    name: 'Smoked Fig & Vetiver',
    category: 'signature',
    notes: 'Crushed fig leaf · Haitian vetiver root · Raw wildflower beeswax',
    weight: '240 g',
    burnTime: '60 hrs',
    price: 74,
    visual: 'match',
  },
  {
    id: 'evening-tray-set',
    code: 'No. 03',
    name: 'Evening Ritual Tray Set',
    category: 'ritual',
    notes: 'No. 01 Candle · Long apothecary matches · Honed travertine tray',
    weight: 'Set of 3',
    burnTime: '55 hrs',
    price: 135,
    visual: 'tray',
  },
];
