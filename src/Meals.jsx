// src/components/Meals.jsx
import Meal from './Meal.jsx';

const mealsData = [
  {
    name: "Rajma Chawal",
    type: "Vegetarian",
    ingredients: ["Rajma (Kidney Beans)", "Rice", "Onion", "Tomato", "Ginger", "Garlic", "Spices"],
  },
  {
    name: "Palak Paneer",
    type: "High-Protein Vegetarian",
    ingredients: ["Paneer", "Spinach", "Garlic", "Green Chili", "Cream", "Spices"],
  },
  {
    name: "Chicken Curry with Roti",
    type: "Non-Vegetarian",
    ingredients: ["Chicken", "Onion", "Tomato", "Garlic", "Yogurt", "Spices", "Wheat Flour"],
  },
  {
    name: "Poha",
    type: "Light Breakfast",
    ingredients: ["Flattened Rice", "Mustard Seeds", "Curry Leaves", "Onion", "Green Chili", "Peanuts"],
  },
  {
    name: "Masoor Dal with Rice",
    type: "Vegan",
    ingredients: ["Masoor Dal", "Tomato", "Turmeric", "Garlic", "Cumin", "Rice"],
  },
];

export default function Meals() {
  return (
    <div className="p-4 grid gap-4 sm:grid-cols-2">
      {mealsData.map((meal, idx) => (
        <Meal key={idx} {...meal} />
      ))}
    </div>
  );
}
