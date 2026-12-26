export type FoodArtKey =
  | 'thali'
  | 'bowl'
  | 'dosa'
  | 'pav'
  | 'vada'
  | 'wrap'
  | 'cup'
  | 'cake'
  | 'croissant'
  | 'naan'
  | 'paneer'
  | 'khichdi'
  | 'chai';

export interface MenuItem {
  id: string;
  name: string;
  cat: string;
  price: number;
  veg: boolean;
  art: FoodArtKey;
  color: string;
  img: string;
  desc: string;
}

export const menuData: MenuItem[] = [
  {
    id: 'puran-poli-thali',
    name: 'Puran Poli Thali',
    cat: 'Maharashtrian',
    price: 220,
    veg: true,
    art: 'thali',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/puran-poli-thali.jpg`,
    desc: 'Sweet flatbread with dal, rice and sides',
  },
  {
    id: 'misal-pav',
    name: 'Misal Pav',
    cat: 'Maharashtrian',
    price: 110,
    veg: true,
    art: 'bowl',
    color: '#d95d39',
    img: `${import.meta.env.BASE_URL}images/menu/misal-pav.jpg`,
    desc: 'Spicy usal curry topped with farsan and pav',
  },
  {
    id: 'sabudana-khichdi',
    name: 'Sabudana Khichdi',
    cat: 'Maharashtrian',
    price: 140,
    veg: true,
    art: 'khichdi',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/sabudana-khichdi.jpg`,
    desc: 'Fluffy tapioca pearls with peanuts and chilli',
  },
  {
    id: 'vada-pav',
    name: 'Vada Pav',
    cat: 'Street food',
    price: 35,
    veg: true,
    art: 'vada',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/vada-pav.jpg`,
    desc: 'Crispy potato fritter in a soft bun with chutney',
  },
  {
    id: 'pav-bhaji',
    name: 'Pav Bhaji',
    cat: 'Street food',
    price: 110,
    veg: true,
    art: 'bowl',
    color: '#d94f2e',
    img: `${import.meta.env.BASE_URL}images/menu/pav-bhaji.jpg`,
    desc: 'Buttered buns with spiced vegetable mash',
  },
  {
    id: 'paneer-frankie',
    name: 'Paneer Frankie',
    cat: 'Street food',
    price: 120,
    veg: true,
    art: 'wrap',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/paneer-frankie.jpg`,
    desc: 'Grilled paratha wrap with paneer filling',
  },
  {
    id: 'double-cheeseburger',
    name: 'Double Cheeseburger',
    cat: 'Street food',
    price: 180,
    veg: false,
    art: 'pav',
    color: '#c98f2c',
    img: `${import.meta.env.BASE_URL}images/menu/double-cheeseburger.jpg`,
    desc: 'Juicy double patty burger with melted cheddar in a brioche bun',
  },
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    cat: 'South Indian',
    price: 130,
    veg: true,
    art: 'dosa',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/masala-dosa.jpg`,
    desc: 'Crisp rice crepe with potato filling, sambar and chutney',
  },
  {
    id: 'medu-vada',
    name: 'Medu Vada',
    cat: 'South Indian',
    price: 80,
    veg: true,
    art: 'vada',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/medu-vada.jpg`,
    desc: 'Lentil doughnuts served with sambar',
  },
  {
    id: 'idli-sambar',
    name: 'Idli Sambar',
    cat: 'South Indian',
    price: 70,
    veg: true,
    art: 'pav',
    color: '#f7f1e3',
    img: `${import.meta.env.BASE_URL}images/menu/idli-sambar.jpg`,
    desc: 'Steamed rice cakes with hot sambar',
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    cat: 'North Indian',
    price: 260,
    veg: false,
    art: 'bowl',
    color: '#c9431f',
    img: `${import.meta.env.BASE_URL}images/menu/butter-chicken.jpg`,
    desc: 'Creamy tomato curry with tandoori chicken',
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    cat: 'North Indian',
    price: 50,
    veg: true,
    art: 'naan',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/garlic-naan.jpg`,
    desc: 'Freshly baked tandoori bread with garlic butter',
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    cat: 'North Indian',
    price: 210,
    veg: true,
    art: 'paneer',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/paneer-butter-masala.jpg`,
    desc: 'Soft paneer cubes in a rich tomato-cashew gravy',
  },
  {
    id: 'bun-maska',
    name: 'Bun Maska',
    cat: 'Bakery',
    price: 45,
    veg: true,
    art: 'pav',
    color: '#e8b567',
    img: `${import.meta.env.BASE_URL}images/menu/bun-maska.jpg`,
    desc: 'Toasted buttery bun — the tea-time classic',
  },
  {
    id: 'croissant',
    name: 'Croissant',
    cat: 'Bakery',
    price: 70,
    veg: true,
    art: 'croissant',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/croissant.jpg`,
    desc: 'Buttery, flaky French pastry, baked daily',
  },
  {
    id: 'mawa-cake',
    name: 'Mawa Cake',
    cat: 'Bakery',
    price: 90,
    veg: true,
    art: 'cake',
    color: '#e8c48f',
    img: `${import.meta.env.BASE_URL}images/menu/mawa-cake.jpg`,
    desc: 'Dense milk cake with cardamom and nuts',
  },
  {
    id: 'brownie',
    name: 'Brownie',
    cat: 'Bakery',
    price: 95,
    veg: true,
    art: 'cake',
    color: '#4a2c1c',
    img: `${import.meta.env.BASE_URL}images/menu/brownie.jpg`,
    desc: 'Warm chocolate fudge brownie',
  },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    cat: 'Beverages',
    price: 60,
    veg: true,
    art: 'cup',
    color: '#6f4a2a',
    img: `${import.meta.env.BASE_URL}images/menu/filter-coffee.jpg`,
    desc: 'Strong South Indian brew, served hot',
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    cat: 'Beverages',
    price: 40,
    veg: true,
    art: 'chai',
    color: '',
    img: `${import.meta.env.BASE_URL}images/menu/masala-chai.jpg`,
    desc: 'Spiced tea with ginger and cardamom',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    cat: 'Beverages',
    price: 110,
    veg: true,
    art: 'cup',
    color: '#a9784c',
    img: `${import.meta.env.BASE_URL}images/menu/cappuccino.jpg`,
    desc: 'Espresso with velvety steamed milk',
  },
];

export const menuCategories: string[] = [
  'All',
  ...Array.from(new Set(menuData.map((m) => m.cat))),
];
