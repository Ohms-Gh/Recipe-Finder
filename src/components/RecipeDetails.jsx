import React from 'react'
import { parseIngredients } from '../utils/mealUtils'

export default function RecipeDetails({ meal, onBack, onFavToggle, isFav }) {
  if (!meal) return null
  const ingredients = parseIngredients(meal)

  // extract youtube id if possible
  let youtubeId = null
  if (meal.strYoutube) {
    try {
      const url = new URL(meal.strYoutube)
      if (url.hostname.includes('youtube')) {
        const v = url.searchParams.get('v')
        youtubeId = v || url.pathname.split('/').pop()
      }
    } catch (e) {
      // ignore
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-4">
        <button className="px-3 py-1 rounded bg-gray-100" onClick={onBack}>← Back</button>
        <h2 className="text-2xl font-bold">{meal.strMeal}</h2>
        <div className="ml-auto">
          <button
            onClick={() => onFavToggle(meal)}
            className="px-3 py-1 bg-amber-100 rounded-md text-amber-800"
          >
            {isFav ? '★ Favorite' : '☆ Add to favorites'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded-lg object-cover" />
          <div className="mt-4 text-sm text-gray-600">
            <p><strong>Category:</strong> {meal.strCategory}</p>
            <p><strong>Cuisine:</strong> {meal.strArea}</p>
            {meal.strSource && <p><a className="text-indigo-600" href={meal.strSource} target="_blank" rel="noreferrer">Source link</a></p>}
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold mb-2">Ingredients</h3>
          <ul className="grid grid-cols-2 gap-2 mb-4">
            {ingredients.map((it, idx) => (
              <li key={idx} className="text-sm border rounded p-2 bg-gray-50">{it.measure} {it.ingredient}</li>
            ))}
          </ul>

          <h3 className="text-lg font-semibold mb-2">Instructions</h3>
          <p className="whitespace-pre-line text-sm text-gray-700 mb-4">{meal.strInstructions}</p>

          {youtubeId && (
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Video</h4>
              <div className="aspect-video">
                <iframe
                  title="recipe-video"
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  allowFullScreen
                  className="w-full h-64 rounded-lg"
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
