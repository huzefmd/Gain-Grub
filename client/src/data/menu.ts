import chicken from "@/assets/dish-chicken-bowl.jpg";
import paneer from "@/assets/dish-paneer-bowl.jpg";
import eggwrap from "@/assets/dish-egg-wrap.jpg";
import salad from "@/assets/dish-salad-bowl.jpg";
import ricebowl from "@/assets/dish-rice-bowl.jpg";
import greenjuice from "@/assets/dish-green-juice.jpg";

export type Category =
  | "Proteins"
  | "Salads"
  | "Rice Bowls"
  | "Veggies"
  | "Juices";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number; // INR
  calories: number;
  protein: number; // g
  carbs: number; // g
  fats: number; // g
  image: string;
}

export const categories: Category[] = [
  "Proteins",
  "Salads",
  "Rice Bowls",
  "Veggies",
  "Juices",
];

export const menuItems: MenuItem[] = [
  // Proteins
  {
    id: "protein-chicken-100g",
    name: "100 g Chicken Breast (Boiled/Grilled)",
    category: "Proteins",
    price: 120,
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
    image: chicken,
  },
  {
    id: "protein-paneer-100g",
    name: "100 g Low-Fat Paneer",
    category: "Proteins",
    price: 100,
    calories: 150,
    protein: 18,
    carbs: 4,
    fats: 8,
    image: paneer,
  },
  {
    id: "protein-egg-1pc",
    name: "1 Whole Boiled Egg",
    category: "Proteins",
    price: 20,
    calories: 77,
    protein: 6.3,
    carbs: 0.6,
    fats: 5.3,
    image: eggwrap,
  },

  // Salads
  {
    id: "salad-chicken-200g",
    name: "Chicken Salad 200 g",
    category: "Salads",
    price: 180,
    calories: 200,
    protein: 32.5,
    carbs: 7,
    fats: 3.8,
    image: salad,
  },
  {
    id: "salad-paneer-200g",
    name: "Paneer Salad 200 g",
    category: "Salads",
    price: 160,
    calories: 185,
    protein: 21,
    carbs: 13,
    fats: 8.3,
    image: salad,
  },
  {
    id: "salad-bean-chickpea",
    name: "Kidney Beans & Chickpea Salad",
    category: "Salads",
    price: 140,
    calories: 328,
    protein: 17,
    carbs: 58,
    fats: 2.6,
    image: salad,
  },
  {
    id: "salad-sprouts-200g",
    name: "Sprouts Salad 200 g",
    category: "Salads",
    price: 120,
    calories: 230,
    protein: 15,
    carbs: 40,
    fats: 3,
    image: salad,
  },
  {
    id: "salad-mixed-fruit-100g",
    name: "Mixed Fruit Salad 100 g",
    category: "Salads",
    price: 60,
    calories: 50,
    protein: 0.6,
    carbs: 13,
    fats: 0.2,
    image: salad,
  },

  // Rice Bowls
  {
    id: "rice-veggie-300g",
    name: "Veggie Rice 300 g",
    category: "Rice Bowls",
    price: 150,
    calories: 318,
    protein: 6.8,
    carbs: 70.34,
    fats: 0.82,
    image: ricebowl,
  },
  {
    id: "rice-chicken-veg",
    name: "Chicken Veg Rice Bowl",
    category: "Rice Bowls",
    price: 180,
    calories: 380,
    protein: 36,
    carbs: 46,
    fats: 4.1,
    image: ricebowl,
  },
  {
    id: "rice-paneer-veg",
    name: "Paneer Veggie Rice Bowl",
    category: "Rice Bowls",
    price: 170,
    calories: 360,
    protein: 23,
    carbs: 52,
    fats: 7.5,
    image: ricebowl,
  },
  {
    id: "rice-scrambled-egg-veg",
    name: "Scrambled Egg Veggie Rice",
    category: "Rice Bowls",
    price: 160,
    calories: 368,
    protein: 16.9,
    carbs: 40.5,
    fats: 14.8,
    image: ricebowl,
  },

  // Veggies & Sides
  {
    id: "veg-boiled-200g",
    name: "Boiled Veggies 200 g",
    category: "Veggies",
    price: 110,
    calories: 112,
    protein: 6,
    carbs: 21.6,
    fats: 1.4,
    image: salad,
  },
  {
    id: "veg-sweet-potato-100g",
    name: "Boiled Sweet Potato 100 g",
    category: "Veggies",
    price: 60,
    calories: 86,
    protein: 1.6,
    carbs: 20.1,
    fats: 0.1,
    image: ricebowl,
  },
  {
    id: "veg-broccoli-100g",
    name: "Boiled Broccoli 100 g",
    category: "Veggies",
    price: 70,
    calories: 35,
    protein: 2.4,
    carbs: 7.2,
    fats: 0.4,
    image: salad,
  },

  // Juices
  {
    id: "juice-abc-300ml",
    name: "ABC Juice 300 ml",
    category: "Juices",
    price: 120,
    calories: 120,
    protein: 2,
    carbs: 29,
    fats: 0.4,
    image: greenjuice,
  },
  {
    id: "juice-watermelon-300ml",
    name: "Watermelon Juice 300 ml",
    category: "Juices",
    price: 100,
    calories: 90,
    protein: 1.5,
    carbs: 23,
    fats: 0.5,
    image: greenjuice,
  },
  {
    id: "juice-orange-300ml",
    name: "Orange Juice 300 ml",
    category: "Juices",
    price: 120,
    calories: 145,
    protein: 2,
    carbs: 33,
    fats: 0.3,
    image: greenjuice,
  },
  {
    id: "juice-pineapple-300ml",
    name: "Pineapple Juice 300 ml",
    category: "Juices",
    price: 120,
    calories: 150,
    protein: 1,
    carbs: 37,
    fats: 0.5,
    image: greenjuice,
  },
];
