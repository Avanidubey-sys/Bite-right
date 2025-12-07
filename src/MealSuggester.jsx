import React, { useState } from "react";
import UserForm from "./UserForm";
import Meal from "./Meal";
import { meals } from "./MealData";

export default function MealSuggester() {
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [currentMealIndex, setCurrentMealIndex] = useState(0);

  const suggestMeals = (formData) => {
    const { age, weight, height, medicalConditions } = formData;

    let category = "";
    if (age <= 5) category = "baby";
    else if (age <= 10) category = "child";
    else if (age <= 15) category = "teen";
    else if (age <= 30) category = "young";
    else if (age <= 60) category = "adult";
    else category = "senior";

    let suggestions = meals.filter(meal => {
      if (
        medicalConditions.some(condition => meal.tag.includes(condition)) ||
        (age <= 10 && meal.tag.includes("light")) ||
        (age > 10 && meal.tag.includes("heavy"))
      ) {
        return true;
      }
      return false;
    });

    if (suggestions.length === 0) {
      suggestions = meals.filter(m => m.tag === "light"); // fallback
    }

    setFilteredMeals(suggestions);
    setCurrentMealIndex(0);
  };

  const showAlternateMeal = () => {
    setCurrentMealIndex((prev) => (prev + 1) % filteredMeals.length);
  };

  return (
    <div className="meal-suggester-container">
      <h1 className="heading"> Bite-Right: Meal Suggester</h1>
      <UserForm onSubmit={suggestMeals} />
      {filteredMeals.length > 0 && (
        <Meal
          meal={filteredMeals[currentMealIndex]}
          onAlternate={showAlternateMeal}
        />
      )}
    </div>
  );
}

