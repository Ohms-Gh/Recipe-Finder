import React from 'react'
import RecipeCard from './RecipeCard'

export default function RecipeList({ meals, onSelect, favs, onFavToggle }) {
  if (!meals) return null
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {meals.map((m) => (
        <RecipeCard
          key={m.idMeal}
          meal={m}
          onSelect={onSelect}
          onFavToggle={onFavToggle}
          isFav={!!favs.find(f => f.idMeal === m.idMeal)}
        />
      ))}
    </div>
  )
}
