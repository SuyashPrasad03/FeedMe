import React, { useState, useMemo } from 'react';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  X,
  CreditCard,
  Sun,
  Moon,
  User,
  Pencil,
  Save,
  XCircle,
  // Menu, // Removed
  // Home, // Removed
  // Info, // Removed
  // Settings, // Removed
  UtensilsCrossed,
  Leaf, // For Veg filter
  Drumstick, // For Non-Veg filter
  CheckCircle, // For checkout success
  Banknote, // For COD
  Smartphone, // For UPI
  ArrowLeft, // For cart page 'back' button
  QrCode, // For UPI QR Code
  List, // For Category Nav
} from 'lucide-react';

// --- Mock Data for Menu Items (NEW FULL MENU) ---
const MOCK_MENU_ITEMS = [
  // --- Value Combos ---
  {
    id: 1,
    name: 'Dal Makhani and Vegetable Biryani and Matar Paneer [Quarter] [Serves 1]',
    description: 'Dal Makhani and Vegetable Biryani and Matar Paneer [Quarter] [Serves 1]',
    price: 299,
    image: 'https://placehold.co/600x400/F59E0B/FFF?text=Veg+Combo',
    type: 'veg',
    category: 'Value Combos',
  },
  {
    id: 2,
    name: 'Jeera Rice [Full ] with Paneer Karahi [Half] & Gulab Jamun [2 Pieces] [Serves 2]',
    description: 'Jeera Rice [Full ] with Paneer Karahi [Half] & Gulab Jamun [2 Pieces] [Serves 2]',
    price: 285,
    image: 'https://placehold.co/600x400/F59E0B/FFF?text=Paneer+Combo',
    type: 'veg',
    category: 'Value Combos',
  },
  {
    id: 3,
    name: 'Masala Dosa with Onion Masala Dosa & Vegetable Uttapam [Serves 2]',
    description: 'Masala Dosa with Onion Masala Dosa & Vegetable Uttapam [Serves 2]',
    price: 266,
    image: 'https://placehold.co/600x400/F59E0B/FFF?text=Dosa+Combo',
    type: 'veg',
    category: 'Value Combos',
  },
  {
    id: 4,
    name: 'Egg Masala [Quarter, 2 Eggs] and Vegetable Pulao and Butter Naan and Rasgulla [2 Pieces] [Serves 2]',
    description: 'Egg Masala [Quarter, 2 Eggs] and Vegetable Pulao and Butter Naan and Rasgulla [2 Pieces]',
    price: 285,
    image: 'https://placehold.co/600x400/F59E0B/FFF?text=Egg+Combo',
    type: 'non-veg',
    category: 'Value Combos',
  },
  {
    id: 5,
    name: 'Chicken Fried Rice [Half] with Boneless Chicken Chilli [Half] & Egg Fry [Quarter, 2 Eggs] [Serves 1]',
    description: 'Chicken Fried Rice [Half] with Boneless Chicken Chilli [Half] & Egg Fry [Quarter, 2 Eggs]',
    price: 294,
    image: 'https://placehold.co/600x400/F59E0B/FFF?text=Chicken+Combo',
    type: 'non-veg',
    category: 'Value Combos',
  },
  {
    id: 6,
    name: 'Mutton Biryani and Boneless Chicken Chilli [Half][Serves 1]',
    description: 'Mutton Biryani and Boneless Chicken Chilli [Half][Serves 1]',
    price: 332,
    image: 'https://placehold.co/600x400/F59E0B/FFF?text=Mutton+Combo',
    type: 'non-veg',
    category: 'Value Combos',
  },
  // --- Breakfast ---
  {
    id: 7,
    name: 'Puri Subji with Jalebi',
    description: 'A classic breakfast of fluffy puris served with a savory potato curry and sweet jalebis.',
    price: 65,
    image: 'https://placehold.co/600x400/EF4444/FFF?text=Puri+Subji',
    type: 'veg',
    category: 'Breakfast',
  },
  {
    id: 8,
    name: 'Chole Bhature',
    description: 'It is a combination of chana masala and bhatura/puri, a fried bread made...',
    price: 100,
    image: 'https://placehold.co/600x400/EF4444/FFF?text=Chole+Bhature',
    type: 'veg',
    category: 'Breakfast',
  },
  // --- South Indian ---
  {
    id: 9,
    name: 'Masala Dosa',
    description: 'Masala dosa is one of the most popular South Indian breakfast dishes.',
    price: 128,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Masala+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 10,
    name: 'Paper Masala Dosa',
    description: 'A thin, crispy dosa with a filling of spiced potatoes.',
    price: 140,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Paper+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 11,
    name: 'Sada Dosa',
    description: 'A plain, crispy dosa without any filling.',
    price: 108,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Sada+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 12,
    name: 'Special Dosa',
    description: 'A special variation of the classic dosa.',
    price: 165,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Special+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 13,
    name: 'Paneer Dosa',
    description: 'Paneer Dosa has a tangy filling of paneer in dosa.',
    price: 195,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Paneer+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 14,
    name: 'Butter Masala Dosa',
    description: 'Butter Masala Dosa is all about the potato masala smeared generously all over...',
    price: 125,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Butter+Masala+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 15,
    name: 'Onion Masala Dosa',
    description: 'Onion masala dosa is a dosa recipe with finely chopped onion topping over...',
    price: 135,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Onion+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 16,
    name: 'Butter Sada Dosa',
    description: 'Butter Masala Dosa is Butter Topped with Dosa',
    price: 120,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Butter+Sada+Dosa',
    type: 'veg',
    category: 'South Indian',
  },
  {
    id: 17,
    name: 'Vegetable Uttapam',
    description: 'A thick pancake (dosa) topped with chopped vegetables.',
    price: 90,
    image: 'https://placehold.co/600x400/22C55E/FFF?text=Uttapam',
    type: 'veg',
    category: 'South Indian',
  },
  // --- Starters ---
  {
    id: 18,
    name: 'Paneer Chilli',
    description: 'Chilli Paneer recipe, the fried paneer cubes are tossed in a sweet, sour, spicy sauce.',
    price: 140,
    image: 'https://placehold.co/600x400/FCD34D/333?text=Paneer+Chilli',
    type: 'veg',
    category: 'Starters',
  },
  {
    id: 19,
    name: 'Mushroom Chilli',
    description: 'Mushroom Chilli Recipe are deep-fried mushrooms sautéed with spicy green chillies...',
    price: 140,
    image: 'https://placehold.co/600x400/FCD34D/333?text=Mushroom+Chilli',
    type: 'veg',
    category: 'Starters',
  },
  {
    id: 20,
    name: 'Veg Manchurian',
    description: 'Veg Manchurian is a tasty Indo Chinese dish of fried veg manchurian balls.',
    price: 90,
    image: 'https://placehold.co/600x400/FCD34D/333?text=Manchurian',
    type: 'veg',
    category: 'Starters',
  },
  {
    id: 21,
    name: 'Egg Fry [Quarter, 2 Eggs]',
    description: 'Spiced and fried eggs.',
    price: 70,
    image: 'https://placehold.co/600x400/FCD34D/333?text=Egg+Fry',
    type: 'non-veg',
    category: 'Starters',
  },
  {
    id: 22,
    name: 'Tandoori Chicken',
    description: 'Chicken dish prepared by roasting chicken marinated in yogurt and spices.',
    price: 240,
    image: 'https://placehold.co/600x400/3B82F6/FFF?text=Tandoori+Chicken',
    type: 'non-veg',
    category: 'Starters',
  },
  {
    id: 23,
    name: 'Chicken Chilli',
    description: 'Chilli chicken is a sweet, spicy & slightly sour crispy appetizer made with...',
    price: 140,
    image: 'https://placehold.co/600x400/3B82F6/FFF?text=Chicken+Chilli',
    type: 'non-veg',
    category: 'Starters',
  },
  {
    id: 24,
    name: 'Boneless Chicken Chilli',
    description: 'Boneless chicken pieces are marinated in a mix of soy sauce, chilli sauce.',
    price: 150,
    image: 'https://placehold.co/600x400/3B82F6/FFF?text=Boneless+Chicken+Chilli',
    type: 'non-veg',
    category: 'Starters',
  },
  {
    id: 25,
    name: 'Fish Fry [Quarter, 2 Pieces]',
    description: 'Fresh fish marinated in spices and deep fried.',
    price: 115,
    image: 'https://placehold.co/600x400/3B82F6/FFF?text=Fish+Fry',
    type: 'non-veg',
    category: 'Starters',
  },
  // --- Main Course - DAL ---
  {
    id: 26,
    name: 'Dal Tadka',
    description: '[Quarter] Dal tadka is a popular Indian dish where cooked spiced lentils are...',
    price: 110,
    image: 'https://placehold.co/600x400/A16207/FFF?text=Dal+Tadka',
    type: 'veg',
    category: 'Main Course - DAL',
  },
  {
    id: 27,
    name: 'Dal Tadka Fry',
    description: '[Quarter] Dal tadka is one of the most popular lentil dish served in...',
    price: 140,
    image: 'https://placehold.co/600x400/A16207/FFF?text=Dal+Tadka+Fry',
    type: 'veg',
    category: 'Main Course - DAL',
  },
  {
    id: 28,
    name: 'Dal Fry',
    description: '[Quarter] Dal fry is made by soft cooking lentils in a pressure cooker...',
    price: 105,
    image: 'https://placehold.co/600x400/A16207/FFF?text=Dal+Fry',
    type: 'veg',
    category: 'Main Course - DAL',
  },
  {
    id: 29,
    name: 'Plain Dal',
    description: 'Quarter. Simple, comforting boiled lentils.',
    price: 28,
    image: 'https://placehold.co/600x400/A16207/FFF?text=Plain+Dal',
    type: 'veg',
    category: 'Main Course - DAL',
  },
  {
    id: 30,
    name: 'Dal Makhani',
    description: 'Quarter. Creamy and buttery black lentils.',
    price: 120,
    image: 'https://placehold.co/600x400/A16207/FFF?text=Dal+Makhani',
    type: 'veg',
    category: 'Main Course - DAL',
  },
  // --- VEG MAIN COURSE ---
  {
    id: 31,
    name: 'Matar Paneer [Quarter]',
    description: 'Matar paneer is one of the most popular paneer dishes made with green...',
    price: 145,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Matar+Paneer',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 32,
    name: 'Palak Paneer [Quarter]',
    description: 'Palak paneer is a classic curry dish from North Indian cuisine made with...',
    price: 145,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Palak+Paneer',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 33,
    name: 'Paneer Butter Masala [Quarter]',
    description: 'Paneer butter masala is essentially cooked in butter, has a smooth silky curry...',
    price: 160,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Paneer+Butter+Masala',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 34,
    name: 'Paneer Do Pyaza [Quarter]',
    description: 'This is yet another Indian curry recipe wherein amount of onion used is...',
    price: 160,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Paneer+Do+Pyaza',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 35,
    name: 'Vegetable Handi [Quarter]',
    description: 'Mixed vegetables cooked in a rich and creamy gravy.',
    price: 225,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Veg+Handi',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 36,
    name: 'Paneer Karahi [Half]',
    description: 'Soft Paneer pieces and bell peppers are cooked in a spicy masala',
    price: 245,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Paneer+Karahi',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 37,
    name: 'Paneer Handi [Half]',
    description: 'Handi paneer is a delicious and creamy gravy cooked in a handi.',
    price: 245,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Paneer+Handi',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 38,
    name: 'Paneer Bhurji [Quarter]',
    description: 'Scrambled paneer cooked with onions, tomatoes, and spices.',
    price: 175,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Paneer+Bhurji',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 39,
    name: 'Shahi Paneer [Quarter]',
    description: 'A royal dish of paneer in a creamy, nutty, and tomato-based gravy.',
    price: 175,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Shahi+Paneer',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 40,
    name: 'Mix Veg [Quarter]',
    description: 'Mixed vegetable sabji /sabzi is Incredibly healthy and delicious Indian curry made with...',
    price: 125,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Mix+Veg',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 41,
    name: 'Aloo Dum [Quarter]',
    description: 'Potatoes cooked in a rich, spicy gravy.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Dum',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 42,
    name: 'Aloo Do Pyaza [Quarter]',
    description: 'Potatoes cooked with a generous amount of onions.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Do+Pyaza',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 43,
    name: 'Aloo Matar [Quarter]',
    description: 'This aloo matar is a simple sabzi made of potatoes & fresh peas.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Matar',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 44,
    name: 'Aloo Jeera [Quarter]',
    description: 'Potatoes sautéed with cumin seeds.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Jeera',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 45,
    name: 'Aloo Parwal [Quarter]',
    description: 'Aloo and Parwal cooked in a spicy curry.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Parwal',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 46,
    name: 'Aloo Gobi [Quarter]',
    description: 'Aloo and gobi are cooked in a spicy onion and tomato curry.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Gobi',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 47,
    name: 'Aloo Parwal Bhujia [Quarter]',
    description: 'Dry stir-fry of potatoes and pointed gourd.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Parwal+Bhujia',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 48,
    name: 'Bhindi Bhujia [Quarter]',
    description: 'Stir-fried okra.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Bhindi+Bhujia',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 49,
    name: 'Karela Bhujia [Quarter]',
    description: 'Stir-fried bitter gourd.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Karela+Bhujia',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 50,
    name: 'Aloo Gobi Bhujia [Quarter]',
    description: 'Dry stir-fry of potatoes and cauliflower.',
    price: 105,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Aloo+Gobi+Bhujia',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 51,
    name: 'Baingan Bharta [Quarter]',
    description: 'Smoky roasted eggplant mash cooked with spices.',
    price: 145,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Baingan+Bharta',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 52,
    name: 'Mushroom Matar [Quarter]',
    description: 'Mushrooms and peas in a creamy tomato-based gravy.',
    price: 155,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Mushroom+Matar',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 53,
    name: 'Mushroom Do Pyaza [Quarter]',
    description: 'Mushroom do pyaza recipe is a flavorsome, delightful dish featuring button mushrooms cooked...',
    price: 170,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Mushroom+Do+Pyaza',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 54,
    name: 'Mushroom Karahi [Half]',
    description: 'Kadai Mushroom is such a super easy and delicious dish of sautéed button...',
    price: 235,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Mushroom+Karahi',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 55,
    name: 'Mushroom Handi [Half]',
    description: 'Kadai Mushroom is such a super easy and delicious dish of sautéed button...',
    price: 245,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Mushroom+Handi',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 56,
    name: 'Chana Masala [Half]',
    description: 'Chana masala is a delicious & flavorful Indian curry made by cooking chickpeas...',
    price: 115,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Chana+Masala',
    type: 'veg',
    category: 'Veg Main Course',
  },
  {
    id: 57,
    name: 'Rajma Curry [Half]',
    description: 'Red kidney beans in a thick gravy with many Indian whole spices.',
    price: 120,
    image: 'https://placehold.co/600x400/16A34A/FFF?text=Rajma+Curry',
    type: 'veg',
    category: 'Veg Main Course',
  },
  // --- EGG AND CHICKEN MAIN COURSE ---
  {
    id: 58,
    name: 'Egg Curry [Quarter, 2 Eggs]',
    description: 'Egg curry is a popular side dish made with boiled eggs cooked in...',
    price: 100,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Egg+Curry',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 59,
    name: 'Egg Do Pyaza [Quarter, 2 Eggs]',
    description: 'Boiled eggs cooked with a generous amount of onions.',
    price: 110,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Egg+Do+Pyaza',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 60,
    name: 'Egg Bhurji [Quarter, 2 Eggs]',
    description: 'Spicy scrambled eggs.',
    price: 70,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Egg+Bhurji',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 61,
    name: 'Omelette Curry [Quarter, 2 Eggs]',
    description: 'Omelette pieces cooked in a savory curry.',
    price: 105,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Omelette+Curry',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 62,
    name: 'Egg Dal Mughlai [Quarter, 2 Eggs]',
    description: 'A rich Mughlai-style curry with eggs and lentils.',
    price: 105,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Egg+Dal+Mughlai',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 63,
    name: 'Egg Masala [Quarter, 2 Eggs]',
    description: 'Boiled eggs in a spicy, thick masala gravy.',
    price: 125,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Egg+Masala',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 64,
    name: 'Chicken Curry [Quarter, 2 Pieces]',
    description: 'A typical curry from the Indian subcontinent consists of chicken stewed in an...',
    price: 185,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Curry',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 65,
    name: 'Chicken Do Pyaza [Quarter, 2 Pieces]',
    description: 'Chicken Do Pyaza is a little bit sweet, spicy and tangy appetizing dish',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Do+Pyaza',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 66,
    name: 'Chicken Masala [Quarter, 2 Pieces]',
    description: 'Chicken masala is an Indian chicken curry where chicken is marinated first and...',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Masala',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 67,
    name: 'Chicken Stew [Quarter, 2 Pieces]',
    description: 'Chicken Stew is a delicious meal with chicken, potatoes and sweet potatoes, onions...',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Stew',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 68,
    name: 'Chicken Bharta [Quarter, 2 Pieces]',
    description: 'A creamy, smoky dish of shredded chicken.',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Bharta',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 69,
    name: 'Chicken Butter Masala [2 Pieces]',
    description: 'Butter chicken or murgh makhani is a curry of chicken in a spiced...',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Butter+Masala',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 70,
    name: 'Chicken Handi [4 Pieces]',
    description: 'Handi chicken is a delicious dish made with chicken cooked on a low...',
    price: 300,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Handi',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 71,
    name: 'Chicken Karahi [4 Pieces]',
    description: 'Kadai chicken is a delicious, spicy & flavorful dish made with chicken, onions,...',
    price: 390,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Karahi',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 72,
    name: 'Chicken Saag [Quarter, 2 Pieces]',
    description: 'Chicken cooked in a creamy spinach gravy.',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Saag',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 73,
    name: 'Chicken Rogan Josh [Quarter, 2 Pieces]',
    description: 'A chicken-based version of the classic Kashmiri curry.',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Rogan+Josh',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 74,
    name: 'Chicken Korma [Quarter, 2 Pieces]',
    description: 'Chicken in a mild, creamy, yogurt-based gravy.',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Korma',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 75,
    name: 'Chicken Dahiwala [Quarter, 2 Pieces]',
    description: 'Chicken cooked in a rich yogurt gravy.',
    price: 195,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Dahiwala',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  {
    id: 76,
    name: 'Chicken Pal Special',
    description: 'Chicken cooked with special spices onion and tomatoes.',
    price: 420,
    image: 'https://placehold.co/600x400/DC2626/FFF?text=Chicken+Pal+Special',
    type: 'non-veg',
    category: 'Egg and Chicken Main Course',
  },
  // --- MUTTON MAIN COURSE ---
  {
    id: 77,
    name: 'Mutton Curry [Quarter, 2 Pieces]',
    description: 'Lamb curry or mutton curry is a dish of slow cooked lamb in...',
    price: 250,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Curry',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 78,
    name: 'Mutton Do Pyaza [Quarter, 2 Pieces]',
    description: 'Mutton cooked with a generous amount of onions.',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Do+Pyaza',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 79,
    name: 'Mutton Masala [Quarter, 2 Pieces]',
    description: 'Mutton cooked in a thick, spicy masala gravy.',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Masala',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 80,
    name: 'Mutton Rogan Josh [Quarter, 2 Pieces]',
    description: 'Rogan josh consists of pieces of lamb or mutton braised with a gravy...',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Rogan+Josh',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 81,
    name: 'Mutton Istoo [Quarter, 2 Pieces]',
    description: 'A hearty mutton stew.',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Istoo',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 82,
    name: 'Mutton Saag [Quarter, 2 Pieces]',
    description: 'Mutton cooked in a creamy spinach gravy.',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Saag',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 83,
    name: 'Mutton Kaleji [Quarter, 2 Pieces]',
    description: 'Mutton liver cooked in a spicy masala.',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Kaleji',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 84,
    name: 'Mutton Korma [Quarter, 2 Pieces]',
    description: 'Mutton korma is a dish made by slow cooking mutton along with yogurt,...',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Korma',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 85,
    name: 'Mutton Dahiwala [Quarter, 2 Pieces]',
    description: 'Mutton cooked in a rich yogurt gravy.',
    price: 265,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Dahiwala',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 86,
    name: 'Mutton Handi [4 Pieces]',
    description: 'Mutton Handi is a very traditional rich stew with lots of spicy and...',
    price: 490,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Handi',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 87,
    name: 'Mutton Karahi [2 Pieces]',
    description: 'Mutton cooked in a karahi with tomatoes, onions, and spices.',
    price: 490,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Karahi',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  {
    id: 88,
    name: 'Mutton Pal Special',
    description: 'House special mutton dish.',
    price: 510,
    image: 'https://placehold.co/600x400/7F1D1D/FFF?text=Mutton+Pal+Special',
    type: 'non-veg',
    category: 'Mutton Main Course',
  },
  // --- FISH MAIN COURSE ---
  {
    id: 89,
    name: 'Fish Curry [Quarter, 2 Pieces]',
    description: 'Fish cooked in a traditional curry sauce.',
    price: 140,
    image: 'https://placehold.co/600x400/0E7490/FFF?text=Fish+Curry',
    type: 'non-veg',
    category: 'Fish Main Course',
  },
  {
    id: 90,
    name: 'Fish Do Pyaza [Quarter, 2 Pieces]',
    description: 'Fish cooked with a generous amount of onions.',
    price: 155,
    image: 'https://placehold.co/600x400/0E7490/FFF?text=Fish+Do+Pyaza',
    type: 'non-veg',
    category: 'Fish Main Course',
  },
  {
    id: 91,
    name: 'Fish Masala [Quarter, 2 Pieces]',
    description: 'Fish cooked in a thick, spicy masala gravy.',
    price: 175,
    image: 'https://placehold.co/600x400/0E7490/FFF?text=Fish+Masala',
    type: 'non-veg',
    category: 'Fish Main Course',
  },
  {
    id: 92,
    name: 'Fish Karahi [Quarter, 2 Pieces]',
    description: 'Fish cooked in a karahi with tomatoes, onions, and spices.',
    price: 365,
    image: 'https://placehold.co/600x400/0E7490/FFF?text=Fish+Karahi',
    type: 'non-veg',
    category: 'Fish Main Course',
  },
  // --- Breads ---
  {
    id: 93,
    name: '1 Tandoori Roti',
    description: 'Whole wheat bread baked in a tandoor.',
    price: 17,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Tandoori+Roti',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 94,
    name: '1 Butter Tandoori Roti',
    description: 'Tandoori roti brushed with butter.',
    price: 20,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Butter+Roti',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 95,
    name: '1 Tawa Roti',
    description: 'Whole wheat bread cooked on a flat griddle.',
    price: 12,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Tawa+Roti',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 96,
    name: '1 Butter Tawa Roti',
    description: 'Tawa roti brushed with butter.',
    price: 17,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Butter+Tawa+Roti',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 97,
    name: '1 Tandoori Paratha',
    description: 'Layered flatbread baked in a tandoor.',
    price: 47,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Tandoori+Paratha',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 98,
    name: '1 Butter Naan',
    description: 'Leavened flatbread baked in a tandoor and brushed with butter.',
    price: 55,
    image: 'https://placehold.co/600x4Example.com/D97706/FFF?text=Butter+Naan',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 99,
    name: '1 Naan',
    description: 'Leavened flatbread baked in a tandoor.',
    price: 50,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Naan',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 100,
    name: '1 Aloo Paratha',
    description: 'Flatbread stuffed with spiced potatoes.',
    price: 55,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Aloo+Paratha',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 101,
    name: '1 Paneer Paratha',
    description: 'Flatbread stuffed with spiced paneer.',
    price: 75,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Paneer+Paratha',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 102,
    name: '1 Lachedar Paratha',
    description: 'Layered, flaky flatbread.',
    price: 50,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Lachedar+Paratha',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 103,
    name: '1 Kulcha',
    description: 'Mildly leavened flatbread.',
    price: 40,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Kulcha',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 104,
    name: '1 Aloo Stuffed Naan',
    description: 'Naan stuffed with spiced potatoes.',
    price: 60,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Aloo+Naan',
    type: 'veg',
    category: 'Breads',
  },
  {
    id: 105,
    name: '1 Paneer Stuffed Naan',
    description: 'Naan stuffed with spiced paneer.',
    price: 75,
    image: 'https://placehold.co/600x400/D97706/FFF?text=Paneer+Naan',
    type: 'veg',
    category: 'Breads',
  },
  // --- Rice and Biryani ---
  {
    id: 106,
    name: 'Plain Rice',
    description: 'Steamed rice.',
    price: 20,
    image: 'https://placehold.co/600x400/FACC15/333?text=Rice',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 107,
    name: 'Basmati Rice',
    description: 'Steamed basmati rice.',
    price: 40,
    image: 'https://placehold.co/600x400/FACC15/333?text=Basmati+Rice',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 108,
    name: 'Jeera Rice',
    description: 'Rice tempered with cumin seeds.',
    price: 50,
    image: 'https://placehold.co/600x400/FACC15/333?text=Jeera+Rice',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 109,
    name: 'Matar Pulao',
    description: 'Matar Pulao is a delicious one pot rice pilaf made with spices and...',
    price: 110,
    image: 'https://placehold.co/600x400/FACC15/333?text=Matar+Pulao',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 110,
    name: 'Vegetable Pulao',
    description: 'Rice pilaf cooked with mixed vegetables.',
    price: 120,
    image: 'https://placehold.co/600x400/FACC15/333?text=Veg+Pulao',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 111,
    name: 'Paneer Pulao',
    description: 'Paneer pulao is a delicious one pot rice pilaf made with spices and...',
    price: 120,
    image: 'https://placehold.co/600x400/FACC15/333?text=Paneer+Pulao',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 112,
    name: 'Vegetable Biryani',
    description: 'Veg biryani is an aromatic rice dish made with basmati rice, spices &...',
    price: 140,
    image: 'https://placehold.co/600x400/FACC15/333?text=Veg+Biryani',
    type: 'veg',
    category: 'Rice and Biryani',
  },
  {
    id: 113,
    name: 'Egg Biryani',
    description: 'Fragrant basmati rice cooked with aromatic biryani spices, herbs & boiled eggs',
    price: 185,
    image: 'https://placehold.co/600x400/FACC15/333?text=Egg+Biryani',
    type: 'non-veg',
    category: 'Rice and Biryani',
  },
  {
    id: 114,
    name: 'Chicken Biryani',
    description: 'Includes layers of chicken, rice, and aromatics that are steamed together',
    price: 215,
    image: 'https://placehold.co/600x400/FACC15/333?text=Chicken+Biryani',
    type: 'non-veg',
    category: 'Rice and Biryani',
  },
  {
    id: 115,
    name: 'Mutton Biryani',
    description: 'Mutton Biryani is a royal dish with beautifully spiced and fragrant layers of...',
    price: 295,
    image: 'https://placehold.co/600x400/FACC15/333?text=Mutton+Biryani',
    type: 'non-veg',
    category: 'Rice and Biryani',
  },
  // --- Fried Rice and Noodles ---
  {
    id: 116,
    name: 'Veg Fried Rice',
    description: 'Stir-fried rice with mixed vegetables.',
    price: 75,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Veg+Fried+Rice',
    type: 'veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 117,
    name: 'Paneer Fried Rice',
    description: 'Stir-fried rice with paneer and vegetables.',
    price: 80,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Paneer+Fried+Rice',
    type: 'veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 118,
    name: 'Jeera Fried Rice',
    description: 'Stir-fried rice with cumin seeds.',
    price: 70,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Jeera+Fried+Rice',
    type: 'veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 119,
    name: 'Veg Chowmein',
    description: '[Veg preparation] Stir-fried noodles with mixed vegetables.',
    price: 70,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Veg+Chowmein',
    type: 'veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 120,
    name: 'Paneer Chowmein',
    description: '[Veg preparation] Stir-fried noodles with paneer and vegetables.',
    price: 95,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Paneer+Chowmein',
    type: 'veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 121,
    name: 'Egg Fried Rice',
    description: 'Stir-fried rice with egg and vegetables.',
    price: 80,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Egg+Fried+Rice',
    type: 'non-veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 122,
    name: 'Egg Chowmein',
    description: 'Stir-fried noodles with egg and vegetables.',
    price: 80,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Egg+Chowmein',
    type: 'non-veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 123,
    name: 'Chicken Fried Rice',
    description: 'Stir-fried rice with chicken, egg, and vegetables.',
    price: 90,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Chicken+Fried+Rice',
    type: 'non-veg',
    category: 'Fried Rice and Noodles',
  },
  {
    id: 124,
    name: 'Chicken Chowmein',
    description: 'Stir-fried noodles with chicken, egg, and vegetables.',
    price: 95,
    image: 'https://placehold.co/600x400/0891B2/FFF?text=Chicken+Chowmein',
    type: 'non-veg',
    category: 'Fried Rice and Noodles',
  },
  // --- Snacks ---
  {
    id: 125,
    name: 'Paneer Pakora',
    description: 'Paneer fritters coated in gram flour batter and deep-fried.',
    price: 185,
    image: 'https://placehold.co/600x400/CA8A04/FFF?text=Paneer+Pakora',
    type: 'veg',
    category: 'Snacks',
  },
  {
    id: 126,
    name: 'Veg Pakora',
    description: 'Mixed vegetable fritters coated in gram flour batter and deep-fried.',
    price: 150,
    image: 'https://placehold.co/600x400/CA8A04/FFF?text=Veg+Pakora',
    type: 'veg',
    category: 'Snacks',
  },
  {
    id: 127,
    name: 'Omelette [Quarter, 2 Eggs]',
    description: 'Beaten eggs cooked with spices, onions, and tomatoes.',
    price: 70,
    image: 'https://placehold.co/600x400/CA8A04/FFF?text=Omelette',
    type: 'non-veg',
    category: 'Snacks',
  },
  // --- Accompaniments ---
  {
    id: 128,
    name: 'Green Salad',
    description: 'Fresh sliced vegetables.',
    price: 45,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Salad',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 129,
    name: 'Onion Salad',
    description: 'Sliced onions with lemon and spices.',
    price: 20,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Onion+Salad',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 130,
    name: 'Dahi [Quarter]',
    description: 'Plain yogurt.',
    price: 50,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Dahi',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 131,
    name: 'Mixed Raita [Quarter]',
    description: 'Yogurt with mixed vegetables and spices.',
    price: 55,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Raita',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 132,
    name: 'Nimbu',
    description: 'Lemon wedges.',
    price: 10,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Lemon',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 133,
    name: 'Makhan',
    description: 'Butter.',
    price: 35,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Butter',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 134,
    name: 'Dry Papad',
    description: 'Roasted papadum.',
    price: 15,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Papad',
    type: 'veg',
    category: 'Accompaniments',
  },
  {
    id: 135,
    name: 'Fried Papad',
    description: 'Fried papadum.',
    price: 15,
    image: 'https://placehold.co/600x400/65A30D/FFF?text=Fried+Papad',
    type: 'veg',
    category: 'Accompaniments',
  },
  // --- Desserts and Beverages ---
  {
    id: 136,
    name: 'Fruit Cream',
    description: 'Creamy dessert with mixed fruits.',
    price: 70,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Fruit+Cream',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  {
    id: 137,
    name: 'Rasgulla [2 Pieces]',
    description: 'Spongy cottage cheese balls soaked in sugar syrup.',
    price: 55,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Rasgulla',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  {
    id: 138,
    name: 'Gulab Jamun [2 Pieces]',
    description: 'Gulab jamun is an Indian dessert of fried dough balls that are soaked...',
    price: 55,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Gulab+Jamun',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  {
    id: 139,
    name: 'Rajbhog [2 Pieces]',
    description: 'A larger version of rasgulla, stuffed with nuts.',
    price: 70,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Rajbhog',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  {
    id: 140,
    name: 'Rasmalai [2 Pieces]',
    description: 'Rasmalai is basically a creamy and milky syrup that consist of Chenna (cottage...',
    price: 70,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Rasmalai',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  {
    id: 141,
    name: 'Cold Beverage [200 ml]',
    description: 'Assorted cold drink.',
    price: 20,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Cold+Drink',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  {
    id: 142,
    name: 'Cold Beverage [300 ml]',
    description: 'Assorted cold drink.',
    price: 30,
    image: 'https://placehold.co/600x400/BE185D/FFF?text=Cold+Drink',
    type: 'veg',
    category: 'Desserts and Beverages',
  },
  // --- Cakes ---
  {
    id: 143,
    name: 'Butterscoth Cake',
    description: 'Classic butterscotch flavored cake.',
    price: 650,
    image: 'https://placehold.co/600x400/4F46E5/FFF?text=Cake',
    type: 'veg',
    category: 'Cakes',
  },
  {
    id: 144,
    name: 'Red Velvet Cake',
    description: 'Moist red velvet cake with cream cheese frosting.',
    price: 670,
    image: 'https://placehold.co/600x400/4F46E5/FFF?text=Red+Velvet',
    type: 'veg',
    category: 'Cakes',
  },
  {
    id: 145,
    name: 'Pineapple Cake',
    description: 'Classic pineapple flavored cake.',
    price: 580,
    image: 'https://placehold.co/600x400/4F46E5/FFF?text=Pineapple+Cake',
    type: 'veg',
    category: 'Cakes',
  },
];
// --- End of new menu items ---


// --- Mock Data for Profile ---
const MOCK_PROFILE = {
  name: 'Suyash',
  email: 'suyash@example.com',
  phone: '+91 98765 43210',
  address: '123, Spice Street, Foodie City, 110001',
};

// --- Main App Component ---
export default function App() {
  const [menuItems] = useState(MOCK_MENU_ITEMS);
  const [cartItems, setCartItems] = useState([]);
  // const [isCartOpen, setIsCartOpen] = useState(false); // Replaced by currentPage
  const [isProfileOpen, setIsProfileOpen] = useState(false); // State for profile panel
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false); // State for checkout modal
  const [checkoutStep, setCheckoutStep] = useState('confirm'); // 'confirm' or 'success'
  const [selectedPayment, setSelectedPayment] = useState('cod'); // 'cod', 'card', 'upi', 'qr'
  const [message, setMessage] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false); // State for dark mode
  const [activeFilter, setActiveFilter] = useState('all'); // State for menu filter
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'cart'
  const [isCategoryNavOpen, setIsCategoryNavOpen] = useState(false); // State for category nav

  // --- Profile State ---
  const [profile, setProfile] = useState(MOCK_PROFILE);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState(MOCK_PROFILE);
  
  // --- Payment State ---
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });
  const [upiId, setUpiId] = useState(''); // State for UPI ID


  // --- Cart Management Functions ---

  /**
   * Adds an item to the cart or increases its quantity.
   */
  const addToCart = (itemToAdd) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === itemToAdd.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === itemToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...itemToAdd, quantity: 1 }];
    });
    // Only show toast if not on cart page
    if (currentPage !== 'cart') {
      showMessage(`${itemToAdd.name} added to cart!`);
    }
  };

  /**
   * Removes an item from the cart or decreases its quantity.
   */
  const removeFromCart = (itemToRemove) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === itemToRemove.id);
      if (existingItem.quantity === 1) {
        return prevItems.filter((item) => item.id !== itemToRemove.id);
      }
      return prevItems.map((item) =>
        item.id === itemToRemove.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  /**
   * Calculates the total price of all items in the cart.
   */
  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  /**
   * Calculates the total number of items in the cart.
   */
  const cartItemCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  // --- Filtered Menu Items ---
  const filteredMenuItems = useMemo(() => {
    if (activeFilter === 'all') {
      return menuItems;
    }
    return menuItems.filter(item => item.type === activeFilter);
  }, [menuItems, activeFilter]);
  
  // --- Grouped Menu Items for Rendering ---
  const menuCategories = useMemo(() => {
    // Get all unique categories in order
    const categories = [...new Set(filteredMenuItems.map(item => item.category))];
    
    // Group items by category
    return categories.map(category => ({
      name: category,
      items: filteredMenuItems.filter(item => item.category === category),
    }));
  }, [filteredMenuItems]);

  // --- Profile Management Functions ---

  /**
   * Handles changes in the profile edit form.
   */
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      // Allow only digits, and cap at 10 characters
      const numericValue = value.replace(/\D/g, ''); // Remove non-digits
      setProfileData((prevData) => ({
        ...prevData,
        [name]: numericValue.slice(0, 10), // Cap length at 10
      }));
    } else {
      setProfileData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  /**
   * Saves the edited profile data.
   */
  const handleProfileSave = () => {
    setProfile(profileData);
    setIsEditingProfile(false);
    showMessage('Profile updated successfully!');
  };

  /**
   * Cancels profile editing and reverts changes.
   */
  const handleProfileCancel = () => {
    setProfileData(profile); // Reset form data
    setIsEditingProfile(false);
  };
  
  /**
   * Handles changes in the card details form.
   */
  const handleCardDetailsChange = (e) => {
    let { name, value } = e.target;
    
    if (name === 'number') {
      // Remove non-digits and add spaces every 4 digits
      value = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
      // Limit to 19 chars (16 digits + 3 spaces)
      value = value.slice(0, 19);
    } else if (name === 'expiry') {
      // Remove non-digits
      value = value.replace(/\D/g, '');
      // Add slash after 2 digits
      if (value.length > 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      } else {
        value = value.slice(0, 4);
      }
    } else if (name === 'cvc') {
      // Remove non-digits and limit length
      value = value.replace(/\D/g, '').slice(0, 4);
    }

    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  /**
   * Handles the final order confirmation.
   */
  const handleConfirmOrder = () => {
    // --- Card validation ---
    if (selectedPayment === 'card') {
      const cardNumber = cardDetails.number.replace(/\s/g, '');
      if (cardNumber.length !== 16 || !/^\d{16}$/.test(cardNumber)) {
        showMessage('Please enter a valid 16-digit card number.');
        return; // Stop the order
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry)) {
        showMessage('Please enter a valid expiry date (MM/YY).');
        return; // Stop the order
      }
      if (cardDetails.cvc.length < 3 || cardDetails.cvc.length > 4) {
        showMessage('Please enter a valid 3 or 4-digit CVC.');
        return; // Stop the order
      }
      console.log("Paying with card:", cardDetails);
    }

    // --- UPI ID validation ---
    if (selectedPayment === 'upi') {
      const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
      if (!upiRegex.test(upiId)) {
        showMessage('Please enter a valid UPI ID (e.g., yourname@bank).');
        return; // Stop the order
      }
      console.log("Paying with UPI ID:", upiId);
    }
    
    // In a real app, this is where you'd send the order to a server
    console.log("Order placed:", cartItems, "Total:", cartTotal.toFixed(2), "Payment:", selectedPayment);

    setCheckoutStep('success');
    setCartItems([]); // Clear the cart

    // Close the checkout modal after a short delay
    setTimeout(() => {
      setIsCheckoutOpen(false);
      setCurrentPage('home'); // Go back to home page
      // Reset step for next time
      setTimeout(() => {
        setCheckoutStep('confirm');
        setCardDetails({ number: '', expiry: '', cvc: '' }); // Reset card details
        setUpiId(''); // Reset UPI ID
      }, 300); 
    }, 3000);
  };


  // --- UI Functions ---

  /**
   * Shows a temporary message toast.
   */
  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  /**
   * Toggles dark mode.
   */
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // --- Render Functions ---

  /**
   * Renders the filter buttons for the menu.
   */
  const renderFilterControls = () => (
    <div className="flex justify-center items-center space-x-4 mb-8">
      <button
        onClick={() => setActiveFilter('all')}
        className={`px-5 py-2 font-semibold rounded-full transition-all duration-300 flex items-center space-x-2 shadow-sm ${
          activeFilter === 'all'
            ? 'bg-orange-600 text-white'
            : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
        }`}
      >
        <span>All</span>
      </button>
      <button
        onClick={() => setActiveFilter('veg')}
        className={`px-5 py-2 font-semibold rounded-full transition-all duration-300 flex items-center space-x-2 shadow-sm ${
          activeFilter === 'veg'
            ? 'bg-green-600 text-white'
            : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
        }`}
      >
        <Leaf className="w-5 h-5" />
        <span>Veg</span>
      </button>
      <button
        onClick={() => setActiveFilter('non-veg')}
        className={`px-5 py-2 font-semibold rounded-full transition-all duration-300 flex items-center space-x-2 shadow-sm ${
          activeFilter === 'non-veg'
            ? 'bg-red-600 text-white'
            : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
        }`}
      >
        <Drumstick className="w-5 h-5" />
        <span>Non-Veg</span>
      </button>
    </div>
  );

  /**
   * Renders the header with the app title and cart button.
   */
  const renderHeader = () => (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md shadow-sm dark:bg-gray-800/90 dark:border-b dark:border-gray-700">
      <nav className="container mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg p-1 -ml-1"
          aria-label="Go to home page"
        >
          <UtensilsCrossed className="w-8 h-8 text-orange-600" />
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            FeedMe
          </h1>
        </button>
        <div className="flex items-center space-x-4">
          {/* --- Profile Button --- */}
          <button
            onClick={() => setIsProfileOpen(true)}
            className="p-2 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            aria-label="View profile"
          >
            <User className="w-6 h-6" />
          </button>

          {/* --- Dark Mode Toggle --- */}
          <button
            onClick={toggleDarkMode}
            className="p-2 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>

          {/* --- Cart Button --- */}
          <button
            onClick={() => setCurrentPage('cart')}
            className="relative p-2 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            aria-label="Open cart"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 block w-5 h-5 bg-orange-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );

  /**
   * Renders the grid of available menu items, grouped by category.
   */
  const renderMenu = () => (
    <div className="max-w-2xl mx-auto space-y-12">
      {menuCategories.length > 0 ? (
        menuCategories.map((category) => (
          <section key={category.name} id={`category-${category.name.replace(/\s+/g, '-')}`}>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b-2 border-orange-500 pb-2">
              {category.name}
            </h2>
            <div className="grid grid-cols-1 gap-8">
              {category.items.map((item) => {
                // Find if this item is in the cart
                const cartItem = cartItems.find(ci => ci.id === item.id);
                
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 dark:bg-gray-800"
                  >
                    <img
                      className="w-full h-48 object-cover"
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src=`https://placehold.co/600x400/CCCCCC/333?text=Image+Missing`;
                      }}
                    />
                    <div className="p-5">
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{item.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-orange-600">
                          ₹{item.price.toFixed(2)}
                        </span>
  
                        {/* --- Conditional Button --- */}
                        {cartItem ? (
                          // --- Quantity Controls ---
                          <div className="flex items-center rounded-lg shadow-md">
                            <button
                              onClick={() => removeFromCart(item)}
                              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-l-lg hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50"
                            >
                              <Minus className="w-5 h-5" />
                            </button>
                            <span className="px-5 py-2 bg-white dark:bg-gray-800 dark:text-white font-semibold text-lg">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() => addToCart(item)}
                              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-r-lg hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50"
                            >
                              <Plus className="w-5 h-5" />
                            </button>
                          </div>
                        ) : (
                          // --- Add to Cart Button ---
                          <button
                            onClick={() => addToCart(item)}
                            className="px-5 py-2 bg-orange-600 text-white font-semibold rounded-lg shadow-md hover:bg-orange-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-75"
                          >
                            Add to Cart
                          </button>
                        )}
                        {/* --- End Conditional Button --- */}
                        
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))
      ) : (
        <div className="text-center col-span-1 py-12">
          <p className="text-xl text-gray-500 dark:text-gray-400">
            No items match your filter.
          </p>
        </div>
      )}
    </div>
  );
  
  /**
   * Renders the Home Page content
   */
  const renderHomePage = () => (
    <>
      {renderFilterControls()}
      {renderMenu()}

      {/* --- Quick Nav FAB --- */}
      <button
        onClick={() => setIsCategoryNavOpen(true)}
        className="fixed bottom-8 right-8 z-20 p-4 bg-orange-600 text-white rounded-full shadow-lg hover:bg-orange-700 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-300 dark:focus:ring-orange-800"
        aria-label="Open menu categories navigation"
      >
        <List className="w-6 h-6" />
      </button>
    </>
  );
  
  /**
   * Renders the Cart Page content
   */
  const renderCartPage = () => (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
        <button 
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Menu</span>
        </button>
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Your Cart</h2>
        <div className="w-20"></div> {/* Spacer */}
      </div>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center dark:text-gray-400 py-12 text-xl">
          Your cart is empty.
        </p>
      ) : (
        <div className="space-y-6">
          {/* Cart Items List */}
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4">
                <img
                  className="w-20 h-20 rounded-lg object-cover"
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src=`https://placehold.co/200x200/CCCCCC/333?text=Img`;
                  }}
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 dark:text-white">{item.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    ₹{item.price.toFixed(2)}
                  </p>
                  <div className="flex items-center mt-2">
                    <button
                      onClick={() => removeFromCart(item)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                    >
                      {item.quantity > 1 ? <Minus className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                    <span className="px-4 font-semibold dark:text-white">{item.quantity}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <span className="font-bold text-lg text-gray-800 dark:text-white">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Cart Footer */}
          <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-medium text-gray-700 dark:text-gray-200">Total:</span>
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full flex justify-center items-center space-x-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75"
            >
              <CreditCard className="w-6 h-6" />
              <span>Proceed to Checkout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  /**
   * Renders the modal for quick category navigation.
   */
  const renderCategoryNav = () => {
    const handleNavClick = (categoryName) => {
      setIsCategoryNavOpen(false);
      // Generate the same ID as in renderMenu
      const elementId = `category-${categoryName.replace(/\s+/g, '-')}`;
      const element = document.getElementById(elementId);
      
      if (element) {
        const headerOffset = 90; // Approx height of sticky header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };

    return (
      <div
        className={`fixed inset-0 z-30 transition-opacity duration-300 ${
          isCategoryNavOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        } flex items-center justify-center p-4`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setIsCategoryNavOpen(false)}
          className="absolute inset-0 bg-black/60"
        ></div>
  
        {/* Modal Panel */}
        <div
          className={`relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-xl transition-all duration-300 ${
            isCategoryNavOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Browse Categories</h2>
            <button
              onClick={() => setIsCategoryNavOpen(false)}
              className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-200 rounded-full dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
  
          <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
            {menuCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => handleNavClick(category.name)}
                className="w-full text-left p-4 rounded-lg text-lg text-gray-700 font-medium hover:bg-orange-100 hover:text-orange-600 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-orange-500 transition-colors duration-200"
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  /**
   * Renders the slide-over profile panel.
   */
  const renderProfilePanel = () => (
    <div
      className={`fixed inset-0 z-30 transition-opacity duration-300 ${
        isProfileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsProfileOpen(false)}
        className="absolute inset-0 bg-black/50"
      ></div>

      {/* Profile Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform duration-300 ${
          isProfileOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col dark:bg-gray-800`}
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">My Profile</h2>
          <button
            onClick={() => setIsProfileOpen(false)}
            className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-200 rounded-full dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Profile Details or Edit Form */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {isEditingProfile ? (
            // --- Edit Form ---
            <div className="space-y-4">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto flex items-center justify-center">
                  <User className="w-12 h-12 text-gray-500 dark:text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase" htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={profileData.name}
                  onChange={handleProfileChange}
                  className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase" htmlFor="phone">Phone</label>
                <input
                  type="tel" // Good for mobile keypads
                  id="phone"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleProfileChange}
                  maxLength={10} // Restrict length
                  className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase" htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  rows="3"
                  value={profileData.address}
                  onChange={handleProfileChange}
                  className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                ></textarea>
              </div>
            </div>
          ) : (
            // --- Display Details ---
            <>
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto flex items-center justify-center">
                  <User className="w-12 h-12 text-gray-500 dark:text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mt-4 dark:text-white">{profile.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{profile.email}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Phone</label>
                  <p className="text-gray-800 dark:text-gray-100 text-lg">{profile.phone}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Address</label>
                  <p className="text-gray-800 dark:text-gray-100 text-lg">{profile.address}</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Panel Footer */}
        <div className="p-5 border-t border-gray-200 dark:border-gray-700 space-y-3">
          {isEditingProfile ? (
            // --- Edit Mode Buttons ---
            <>
              <button
                onClick={handleProfileSave}
                className="w-full flex justify-center items-center space-x-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75"
              >
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </button>
              <button
                onClick={handleProfileCancel}
                className="w-full flex justify-center items-center space-x-2 px-4 py-2 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 transition duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-75"
              >
                <XCircle className="w-5 h-5" />
                <span>Cancel</span>
              </button>
            </>
          ) : (
            // --- Display Mode Button ---
            <button
              onClick={() => {
                setIsEditingProfile(true);
                setProfileData(profile); // Load current profile into form
              }}
              className="w-full flex justify-center items-center space-x-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75"
            >
              <Pencil className="w-5 h-5" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  /**
   * Renders the slide-over cart modal. (This function is now removed)
   */
  // const renderCart = () => ( ... ); // This is now renderCartPage()

  /**
   * Renders the checkout modal.
   */
  const renderCheckoutModal = () => (
    <div
      className={`fixed inset-0 z-40 transition-opacity duration-300 ${
        isCheckoutOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      } flex items-center justify-center p-4`}
    >
      {/* Backdrop */}
      <div
        onClick={() => {
          if (checkoutStep === 'confirm') setIsCheckoutOpen(false);
        }}
        className="absolute inset-0 bg-black/60"
      ></div>

      {/* Modal Panel */}
      <div
        className={`relative w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl transition-all duration-300 ${
          isCheckoutOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {checkoutStep === 'confirm' ? (
          // --- Confirmation Step ---
          <>
            <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Confirm Your Order</h2>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-200 rounded-full dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* --- Payment Method Selection --- */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">Select Payment Method</h3>
                <div className="space-y-3">
                  {/* --- COD --- */}
                  <button
                    onClick={() => setSelectedPayment('cod')}
                    className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      selectedPayment === 'cod'
                        ? 'border-orange-600 bg-orange-50 dark:bg-gray-700'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Banknote className="w-6 h-6 text-green-600" />
                    <span className="font-semibold text-gray-800 dark:text-gray-100">Cash on Delivery</span>
                  </button>
                  
                  {/* --- Card --- */}
                  <button
                    onClick={() => setSelectedPayment('card')}
                    className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      selectedPayment === 'card'
                        ? 'border-orange-600 bg-orange-50 dark:bg-gray-700'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 text-blue-600" />
                    <span className="font-semibold text-gray-800 dark:text-gray-100">Credit/Debit Card</span>
                  </button>
                  
                  {/* --- Card Details Form (Conditional) --- */}
                  {selectedPayment === 'card' && (
                    <div className="pl-10 pr-2 pb-2 space-y-3 animate-fade-in">
                      <div>
                        <label className="text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="card-number">Card Number</label>
                        <input
                          type="tel"
                          id="card-number"
                          name="number"
                          value={cardDetails.number}
                          onChange={handleCardDetailsChange}
                          placeholder="0000 0000 0000 0000"
                          maxLength="19"
                          className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                        />
                      </div>
                      <div className="flex space-x-3">
                        <div className="flex-1">
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="card-expiry">Expiry (MM/YY)</label>
                          <input
                            type="tel"
                            id="card-expiry"
                            name="expiry"
                            value={cardDetails.expiry}
                            onChange={handleCardDetailsChange}
                            placeholder="MM/YY"
                            maxLength="5"
                            className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="card-cvc">CVC</label>
                          <input
                            type="tel"
                            id="card-cvc"
                            name="cvc"
                            value={cardDetails.cvc}
                            onChange={handleCardDetailsChange}
                            placeholder="123"
                            maxLength="4"
                            className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  {/* --- End Card Details Form --- */}

                  {/* --- UPI --- */}
                  <button
                    onClick={() => setSelectedPayment('upi')}
                    className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      selectedPayment === 'upi'
                        ? 'border-orange-600 bg-orange-50 dark:bg-gray-700'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Smartphone className="w-6 h-6 text-purple-600" />
                    <span className="font-semibold text-gray-800 dark:text-gray-100">UPI / Wallet</span>
                  </button>
                  
                  {/* --- UPI ID Form (Conditional) --- */}
                  {selectedPayment === 'upi' && (
                    <div className="pl-10 pr-2 pb-2 space-y-3 animate-fade-in">
                      <div>
                        <label className="text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="upi-id">Enter UPI ID</label>
                        <input
                          type="text"
                          id="upi-id"
                          name="upiId"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@bank"
                          className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                        />
                      </div>
                    </div>
                  )}
                  {/* --- End UPI ID Form --- */}

                  {/* --- UPI QR Code --- */}
                  <button
                    onClick={() => setSelectedPayment('qr')}
                    className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      selectedPayment === 'qr'
                        ? 'border-orange-600 bg-orange-50 dark:bg-gray-700'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <QrCode className="w-6 h-6 text-gray-800 dark:text-white" />
                    <span className="font-semibold text-gray-800 dark:text-gray-100">UPI QR Code</span>
                  </button>

                  {/* --- Conditionally Rendered QR Code --- */}
                  {selectedPayment === 'qr' && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center border border-gray-200 dark:border-gray-700 transition-all duration-300">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-3">
                        Scan the code to pay:
                      </p>
                      <img
                        src="https://i.imgur.com/g1pP19D.png" // <-- This is the placeholder
                        alt="UPI QR Code"
                        className="w-40 h-40 mx-auto rounded-lg border-4 border-white dark:border-gray-700 shadow-md"
                        onError={(e) => {
                          e.target.onerror = null; 
                          e.target.src=`https://placehold.co/160x160/CCCCCC/333?text=QR+Code`;
                        }}
                      />
                    </div>
                  )}
                  {/* --- End QR Code --- */}
                  
                </div>
              </div>

              {/* --- Order Total --- */}
              <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">Total Amount:</p>
                <span className="text-5xl font-bold text-gray-900 dark:text-white">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="p-5 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleConfirmOrder}
                className="w-full flex justify-center items-center space-x-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75"
              >
                <CreditCard className="w-6 h-6" />
                <span>
                  {selectedPayment === 'cod' ? 'Place Order' : 'Confirm & Pay'}
                </span>
              </button>
            </div>
          </>
        ) : (
          // --- Success Step ---
          <div className="p-8 text-center flex flex-col items-center">
            <CheckCircle className="w-20 h-20 text-green-500 mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Thank You!</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">Your order has been placed successfully.</p>
          </div>
        )}
      </div>
    </div>
  );


  /**
   * Renders the message toast for feedback.
   */
  const renderMessageToast = () => (
    <div
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gray-800 text-white rounded-full shadow-lg transition-all duration-300 ${
        message ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } dark:bg-white dark:text-gray-900`}
    >
      {message}
    </div>
  );
  
  /**
   * Renders the current page based on state
   */
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'cart':
        return renderCartPage();
      case 'home':
      default:
        return renderHomePage();
    }
  };
  
  /**
   * Defines CSS animations for the component.
   */
  const animationStyles = `
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fade-in 0.3s ease-out;
    }
  `;

  // --- App Return ---
  return (
    <div className={`font-sans bg-gray-50 min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <style>{animationStyles}</style> {/* Added animation styles */}
      <div className="dark:bg-gray-900 min-h-screen">
        {renderHeader()}
        <main className="container mx-auto max-w-6xl p-8">
          {renderCurrentPage()}
        </main>
        {renderProfilePanel()}
        {renderCategoryNav()} {/* Added Category Nav Modal */}
        {renderCheckoutModal()}
        {renderMessageToast()}
      </div>
    </div>
  );
}