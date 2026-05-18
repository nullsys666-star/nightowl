export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Spicy Nachos', price: 6.99, category: 'Snacks', emoji: '🌮', description: 'Crunchy corn chips with jalapeños and hot cheese dip.' },
  { id: '2', name: 'Midnight Cookies', price: 8.50, category: 'Snacks', emoji: '🍪', description: 'Warm, gooey chocolate chip cookies. Pack of 6.' },
  { id: '3', name: 'Energy Drink Extra', price: 4.20, category: 'Drinks', emoji: '⚡', description: 'High caffeine energy drink to keep you awake.' },
  { id: '4', name: 'Iced Coffee', price: 5.50, category: 'Drinks', emoji: '🥤', description: 'Cold brewed coffee with a splash of milk.' },
  { id: '5', name: 'Sparkling Water', price: 2.99, category: 'Drinks', emoji: '🫧', description: 'Refreshing sparkling water.' },
  { id: '6', name: 'Instant Noodles', price: 3.50, category: 'Snacks', emoji: '🍜', description: 'Spicy chicken flavor instant ramen.' },
  { id: '7', name: 'Phone Charger', price: 14.99, category: 'Essentials', emoji: '🔋', description: 'Universal USB-C fast charging cable.' },
  { id: '8', name: 'Toothpaste', price: 4.99, category: 'Pharmacy', emoji: '🪥', description: 'Minty fresh toothpaste.' },
  { id: '9', name: 'Pain Reliever', price: 7.99, category: 'Pharmacy', emoji: '💊', description: 'Fast-acting ibuprofen, 200mg.' },
  { id: '10', name: 'Gummy Bears', price: 3.99, category: 'Snacks', emoji: '🧸', description: 'Fruity and chewy gummy bears.' },
  { id: '11', name: 'Bottled Water', price: 1.99, category: 'Drinks', emoji: '💧', description: '1L purified drinking water.' },
  { id: '12', name: 'Flashlight & Batteries', price: 12.50, category: 'Essentials', emoji: '🔦', description: 'Compact LED flashlight with batteries.' }
];

export const CATEGORIES = ['All', 'Snacks', 'Drinks', 'Essentials', 'Pharmacy'];
