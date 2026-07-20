import { useQuery } from '@tanstack/react-query'
import {
  searchDrinks,
  getAlcoholicDrinks,
  getNonAlcoholicDrinks,
} from '../features/catalog/catalogService'

export default function useCatalogSearch(searchTerm, activeFilter) {
  return useQuery({
    queryKey: ['drinks', searchTerm, activeFilter],

    queryFn: async () => {
      if (activeFilter === 'alcoholic') {
        return getAlcoholicDrinks()
      }

      if (activeFilter === 'non-alcoholic') {
        return getNonAlcoholicDrinks()
      }

      return searchDrinks(searchTerm)
    },
  })
}