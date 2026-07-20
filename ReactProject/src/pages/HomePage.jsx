import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'

import useDebounce from '../hooks/useDebounce'
import useCatalogSearch from '../hooks/useCatalogSearch'

import ProductCard from '../features/catalog/ProductCard'
import SkeletonCard from '../components/Feedback/SkeletonCard'

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Read search from URL
  const initialSearch = searchParams.get('search') || ''

  const [searchInput, setSearchInput] = useState(initialSearch)
  const [activeFilter, setActiveFilter] = useState('all')

  // Debounce typing
  const debouncedSearch = useDebounce(searchInput, 500)

  // Fetch data
  const {
    data: drinks = [],
    isLoading,
    isError,
  } = useCatalogSearch(debouncedSearch, activeFilter)

  // Update URL when typing
  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchInput(value)

    if (value) {
      setSearchParams({ search: value })
    } else {
      setSearchParams({})
    }
  }
  if (isLoading) {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-[420px] bg-slate-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  )
}
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8 space-y-8">

      {/* HERO */}
      <div className="bg-gradient-to-r from-[var(--brand-navy)] via-[#3A2A4D] to-[var(--brand-burgundy)] rounded-3xl p-10 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Curated Elite Spirits & Fine Mixology
        </h1>

        <p className="text-slate-200 text-lg max-w-2xl">
          Discover premium cocktail formulations, ingredient profiles, and professional mixology specifications.
        </p>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="space-y-4">

        <input
          type="text"
          value={searchInput}
          onChange={handleSearchChange}
          placeholder="Search cocktails..."
          className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg"
        />

        <div className="flex flex-wrap gap-3">
          {[
            { key: 'all', label: 'All Collection' },
            { key: 'alcoholic', label: 'Alcoholic Base' },
            { key: 'non-alcoholic', label: 'Non-Alcoholic Soft Mixers' },
          ].map(filter => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter.key
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-amber-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* ERROR STATE */}
      {isError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <p className="text-red-700 font-medium">
            Unable to fetch catalog data. Please try again.
          </p>
        </div>
      )}

      {/* LOADING STATE */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {!isLoading && drinks.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🍸</div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            No cocktails found
          </h3>
          <p className="text-slate-600">
            Try a different search term or adjust the filter.
          </p>
        </div>
      )}

      {/* PRODUCT GRID */}
      {!isLoading && drinks.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {drinks.map(drink => (
            <ProductCard key={drink.idDrink} drink={drink} />
          ))}
        </div>
      )}
    </div>
  )
}