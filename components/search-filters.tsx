"use client"

import { useState } from "react"
import { ChevronDown, X } from "lucide-react"

interface FilterState {
  searchLocation: string
  priceRange: [number, number]
  propertyType: string[]
  bedrooms: number[]
  amenities: string[]
}

export default function SearchFilters({ onFilterChange }: any) {
  const [filters, setFilters] = useState<FilterState>({
    searchLocation: "",
    priceRange: [500000, 3500000],
    propertyType: [],
    bedrooms: [],
    amenities: [],
  })

  const [expandedSections, setExpandedSections] = useState({
    location: true,
    price: true,
    type: true,
    bedrooms: true,
    amenities: true,
  })

  const propertyTypes = ["House", "Apartment", "Villa", "Townhouse"]
  const bedroomOptions = [1, 2, 3, 4, 5, "6+"]
  const amenitiesList = ["Pool", "Gym", "Parking", "Beach Access", "Garden", "Smart Home", "Concierge", "Fireplace"]

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const updateFilter = (field: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [field]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const toggleArrayFilter = (field: "propertyType" | "bedrooms" | "amenities", value: any) => {
    const currentArray = filters[field] as any[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value]
    updateFilter(field, newArray)
  }

  const resetFilters = () => {
    const defaultFilters = {
      searchLocation: "",
      priceRange: [500000, 3500000] as [number, number],
      propertyType: [],
      bedrooms: [],
      amenities: [],
    }
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  return (
    <div className="p-6 h-screen overflow-y-auto">
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-border">
        <h2 className="text-lg font-bold text-foreground mb-2">Filters</h2>
        <button onClick={resetFilters} className="text-sm text-primary hover:text-primary/80 font-medium">
          Reset All
        </button>
      </div>

      {/* Location Search */}
      <div className="mb-6">
        <button onClick={() => toggleSection("location")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Location</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition-transform ${expandedSections.location ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSections.location && (
          <input
            type="text"
            placeholder="City or neighborhood..."
            value={filters.searchLocation}
            onChange={(e) => updateFilter("searchLocation", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        )}
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <button onClick={() => toggleSection("price")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Price Range</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition-transform ${expandedSections.price ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSections.price && (
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground block mb-2">
                Min: ${(filters.priceRange[0] / 1000000).toFixed(1)}M
              </label>
              <input
                type="range"
                min="500000"
                max="3500000"
                step="100000"
                value={filters.priceRange[0]}
                onChange={(e) => updateFilter("priceRange", [Number(e.target.value), filters.priceRange[1]])}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground block mb-2">
                Max: ${(filters.priceRange[1] / 1000000).toFixed(1)}M
              </label>
              <input
                type="range"
                min="500000"
                max="3500000"
                step="100000"
                value={filters.priceRange[1]}
                onChange={(e) => updateFilter("priceRange", [filters.priceRange[0], Number(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <button onClick={() => toggleSection("type")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Property Type</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition-transform ${expandedSections.type ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSections.type && (
          <div className="space-y-2">
            {propertyTypes.map((type) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.propertyType.includes(type)}
                  onChange={() => toggleArrayFilter("propertyType", type)}
                  className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
                />
                <span className="text-sm text-foreground">{type}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Bedrooms */}
      <div className="mb-6">
        <button onClick={() => toggleSection("bedrooms")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Bedrooms</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition-transform ${expandedSections.bedrooms ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSections.bedrooms && (
          <div className="space-y-2">
            {bedroomOptions.map((bedroom) => (
              <label key={bedroom} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.bedrooms.includes(bedroom)}
                  onChange={() => toggleArrayFilter("bedrooms", bedroom)}
                  className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
                />
                <span className="text-sm text-foreground">
                  {bedroom} Bedroom{bedroom !== 1 ? "s" : ""}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Amenities */}
      <div className="mb-6">
        <button onClick={() => toggleSection("amenities")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Amenities</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition-transform ${expandedSections.amenities ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSections.amenities && (
          <div className="space-y-2">
            {amenitiesList.map((amenity) => (
              <label key={amenity} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => toggleArrayFilter("amenities", amenity)}
                  className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
                />
                <span className="text-sm text-foreground">{amenity}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Active Filters Display */}
      {(filters.searchLocation ||
        filters.propertyType.length > 0 ||
        filters.bedrooms.length > 0 ||
        filters.amenities.length > 0) && (
        <div className="pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-2 font-semibold">Active Filters</p>
          <div className="flex flex-wrap gap-2">
            {filters.searchLocation && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center gap-1">
                {filters.searchLocation}
                <button onClick={() => updateFilter("searchLocation", "")} className="hover:opacity-70">
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.propertyType.map((type) => (
              <span
                key={type}
                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center gap-1"
              >
                {type}
                <button onClick={() => toggleArrayFilter("propertyType", type)} className="hover:opacity-70">
                  <X size={12} />
                </button>
              </span>
            ))}
            {filters.bedrooms.map((bed) => (
              <span
                key={bed}
                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center gap-1"
              >
                {bed} bed
                <button onClick={() => toggleArrayFilter("bedrooms", bed)} className="hover:opacity-70">
                  <X size={12} />
                </button>
              </span>
            ))}
            {filters.amenities.map((amenity) => (
              <span
                key={amenity}
                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center gap-1"
              >
                {amenity}
                <button onClick={() => toggleArrayFilter("amenities", amenity)} className="hover:opacity-70">
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
