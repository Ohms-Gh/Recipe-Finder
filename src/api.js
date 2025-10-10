const BASE = 'https://www.themealdb.com/api/json/v1/1'

export async function searchMealsByName(q) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(q)}`)
  if (!res.ok) throw new Error('Network response was not ok')
  const json = await res.json()
  return json.meals
}

export async function lookupMealById(id) {
  const res = await fetch(`${BASE}/lookup.php?i=${id}`)
  if (!res.ok) throw new Error('Network response was not ok')
  const json = await res.json()
  return json.meals ? json.meals[0] : null
}
