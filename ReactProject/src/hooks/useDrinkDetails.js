import { useQuery } from '@tanstack/react-query'
import { getDrinkById } from '../features/catalog/catalogService'

export default function useDrinkDetails(id) {
  return useQuery({
    queryKey: ['drink', id],
    queryFn: () => getDrinkById(id),
    enabled: !!id, // only run if id exists
  })
}