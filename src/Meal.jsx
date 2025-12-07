import React from "react";


export default function Meal({ meal, onAlternate }) {
  return (
    <div className="meal-card">
      <h2 className="meal-name">{meal.name}</h2>
      <p className="meal-type"><strong>Type:</strong> {meal.type}</p>
      <p className="meal-ingredients">
        <strong>Ingredients:</strong> {meal.ingredients.join(", ")}
      </p>
      <button className="alternate-btn" onClick={onAlternate}>
        Suggest Alternate 🍽️
      </button>
    </div>
  );
}

