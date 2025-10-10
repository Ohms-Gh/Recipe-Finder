import React, { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import RecipeList from './components/RecipeList'
import RecipeDetails from './components/RecipeDetails'
import { searchMealsByName } from './api'

const LS_FAV_KEY = 'rf_favs_v1'

export default function App() {
  const [query, setQuery] = useState('Arrabiata')
  const [meals, setMeals] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(null)
  const [favs, setFavs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_FAV_KEY) || '[]')
    } catch (e) { return [] }
  })

  useEffect(() => {
    doSearch(query)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function doSearch(q) {
    setError(null)
    setLoading(true)
    setSelected(null)
    try {
      const res = await searchMealsByName(q)
      if (!res) {
        setMeals([])
      } else {
        setMeals(res)
      }
    } catch (e) {
      setError(e.message || 'Failed to fetch')
      setMeals([])
    } finally {
      setLoading(false)
    }
  }

  function handleSearch(q) {
    setQuery(q)
    doSearch(q)
  }

  function handleSelect(meal) {
    setSelected(meal)
  }

  function handleBack() {
    setSelected(null)
  }

  function toggleFav(meal) {
    setFavs(prev => {
      const exists = prev.find(m => m.idMeal === meal.idMeal)
      let next
      if (exists) next = prev.filter(m => m.idMeal !== meal.idMeal)
      else next = [meal, ...prev]
      localStorage.setItem(LS_FAV_KEY, JSON.stringify(next))
      return next
    })
  }

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-5xl mx-auto mb-6">
        <h1 className="text-3xl font-bold mb-2">Recipe Finder</h1>
        <p className="text-gray-600 mb-4">Search recipes from TheMealDB. Click a card to view details.</p>
        <SearchBar onSearch={handleSearch} disabled={loading} />
      </header>

      <main className="max-w-5xl mx-auto space-y-6">
        {loading && <div className="text-center text-gray-500">Loading...</div>}
        {error && <div className="text-center text-red-600">{error}</div>}
        {!loading && !selected && (
          <section>
            {meals && meals.length > 0 ? (
              <RecipeList meals={meals} onSelect={handleSelect} favs={favs} onFavToggle={toggleFav} />
            ) : (
              <div className="text-center text-gray-500 p-8 bg-white rounded-2xl shadow">No recipes found for "{query}". Try another search.</div>
            )}
          </section>
        )}

        {selected && (
          <RecipeDetails meal={selected} onBack={handleBack} onFavToggle={toggleFav} isFav={!!favs.find(f => f.idMeal === selected.idMeal)} />
        )}

        <section>
          <h3 className="text-xl font-semibold mb-3">Favorites</h3>
          {favs.length === 0 ? (
            <p className="text-sm text-gray-500">No favorites yet — add some from the cards.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favs.map(f => (
                <div key={f.idMeal} className="bg-white p-3 rounded-xl shadow flex items-center gap-3">
                  <img src={f.strMealThumb} alt={f.strMeal} className="w-16 h-16 object-cover rounded-md" />
                  <div>
                    <div className="font-medium">{f.strMeal}</div>
                    <div className="text-sm text-gray-500">{f.strArea} • {f.strCategory}</div>
                  </div>
                  <div className="ml-auto">
                    <button onClick={() => toggleFav(f)} className="text-sm px-2 py-1 bg-amber-100 rounded">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-5xl mx-auto mt-12 text-sm text-gray-500">Built with ❤️ using TheMealDB API</footer>
    </div>
  )
}
