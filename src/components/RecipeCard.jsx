import React from 'react'

export default function RecipeCard({ meal, onSelect, onFavToggle, isFav }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer flex flex-col" onClick={() => onSelect(meal)}>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-44 object-cover" />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-lg">{meal.strMeal}</h3>
        <p className="text-sm text-gray-500">{meal.strCategory} • {meal.strArea}</p>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-sm text-gray-600">ID: {meal.idMeal}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onFavToggle(meal) }}
            className="px-3 py-1 bg-amber-100 rounded-md text-amber-800 text-sm"
          >
            {isFav ? '★ Favorite' : '☆ Add'}
          </button>
        </div>
      </div>
    </div>
  )
}
