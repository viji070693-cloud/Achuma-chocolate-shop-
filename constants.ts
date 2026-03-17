
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dairy Milk Chocolate',
    price: 100,
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=600&q=80',
    description: 'Smooth and creamy milk chocolate that melts in your mouth.'
  },
  {
    id: '2',
    name: 'Dark Chocolate',
    price: 120,
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=600&q=80',
    description: 'Rich, intense dark chocolate with 70% cocoa for true connoisseurs.'
  },
  {
    id: '3',
    name: 'KitKat Special',
    price: 80,
    image: 'https://images.unsplash.com/photo-1582176604447-aa5144575547?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy wafer fingers covered in thick milk chocolate.'
  },
  {
    id: '4',
    name: 'Chocolate Truffle',
    price: 150,
    image: 'https://images.unsplash.com/photo-1549007994-cb92cfd7d4d8?auto=format&fit=crop&w=600&q=80',
    description: 'Handcrafted truffles with a velvety ganache center.'
  },
  {
    id: '5',
    name: 'Chocolate Cake',
    price: 300,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    description: 'Decadent, moist chocolate cake layered with rich frosting.'
  },
  {
    id: '6',
    name: 'White Chocolate Bliss',
    price: 110,
    image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=600&q=80',
    description: 'Sweet and creamy white chocolate with a hint of vanilla.'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1544480542-142820975d92?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=800&q=80',
];
