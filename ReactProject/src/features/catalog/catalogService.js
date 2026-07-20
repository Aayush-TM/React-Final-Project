import api from '../../config/api'

// Search by name
export async function searchDrinks(searchTerm = '') {
  const endpoint = searchTerm
    ? `search.php?s=${searchTerm}`
    : 'search.php?s=margarita'

  const response = await api.get(endpoint)

  // API returns null when no results
  return response.data.drinks || []
}

// Filter alcoholic drinks
export async function getAlcoholicDrinks() {
  const response = await api.get('filter.php?a=Alcoholic')
  return response.data.drinks || []
}

// Filter non-alcoholic drinks
export async function getNonAlcoholicDrinks() {
  const response = await api.get('filter.php?a=Non_Alcoholic')
  return response.data.drinks || []
}

// Get one drink by ID
export async function getDrinkById(id) {
  const response = await api.get(`lookup.php?i=${id}`)
  return response.data.drinks?.[0] || null
}