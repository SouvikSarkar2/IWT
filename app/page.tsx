"use client"

import { useState } from "react"
import PropertyCard from "@/components/property-card"
import SearchFilters from "@/components/search-filters"
import Header from "@/components/header"
import PropertyDetailsModal from "@/components/property-details-modal"
import { MapPin, Grid3x3, Map } from "lucide-react"

export default function PropertyListingsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid")
  const [filteredProperties, setFilteredProperties] = useState<any[]>(properties)
  const [sortBy, setSortBy] = useState("featured")
  const [selectedProperty, setSelectedProperty] = useState<any>(null)
  const [headerSearch, setHeaderSearch] = useState("")

  const handleFilterChange = (filters: any) => {
    let filtered = [...properties]

    if (filters.priceRange) {
      filtered = filtered.filter((p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1])
    }

    if (filters.propertyType && filters.propertyType.length > 0) {
      filtered = filtered.filter((p) => filters.propertyType.includes(p.type))
    }

    if (filters.bedrooms && filters.bedrooms.length > 0) {
      filtered = filtered.filter((p) => filters.bedrooms.includes(p.bedrooms))
    }

    if (filters.amenities && filters.amenities.length > 0) {
      filtered = filtered.filter((p) => filters.amenities.some((a) => p.amenities.includes(a)))
    }

    if (filters.searchLocation) {
      filtered = filtered.filter((p) => p.location.toLowerCase().includes(filters.searchLocation.toLowerCase()))
    }

    setFilteredProperties(filtered)
  }

  const handleHeaderSearch = (searchTerm: string) => {
    setHeaderSearch(searchTerm)
    let filtered = [...properties]

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredProperties(filtered)
  }

  const handleSort = (sortType: string) => {
    setSortBy(sortType)
    let sorted = [...filteredProperties]

    switch (sortType) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        sorted.sort((a, b) => b.price - a.price)
        break
      case "newest":
        sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        break
      default:
        sorted = properties
    }

    setFilteredProperties(sorted)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleHeaderSearch} searchValue={headerSearch} />

      <div className="flex">
        <aside className="w-80 border-r border-border bg-card/50">
          <SearchFilters onFilterChange={handleFilterChange} />
        </aside>

        <main className="flex-1">
          <div className="border-b border-border bg-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{filteredProperties.length} Properties Found</h1>
                <p className="text-muted-foreground">Browse and save your favorite listings</p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                  className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg border transition-colors ${
                      viewMode === "grid"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    <Grid3x3 size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode("map")}
                    className={`p-2 rounded-lg border transition-colors ${
                      viewMode === "map"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    <Map size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={() => setSelectedProperty(property)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="p-6 h-96 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Map view coming soon</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {selectedProperty && (
        <PropertyDetailsModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
      )}
    </div>
  )
}

const properties = [
  {
    id: 1,
    title: "Modern Penthouse Downtown",
    location: "Downtown, New York",
    price: 2500000,
    image: "/modern-luxury-penthouse-downtown.jpg",
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2800,
    type: "Apartment",
    amenities: ["Pool", "Gym", "Parking"],
    rating: 4.8,
    date: "2024-11-10",
    featured: true,
    description:
      "Stunning penthouse with floor-to-ceiling windows overlooking Central Park. Features include a gourmet kitchen, private elevator access, and a spacious terrace.",
    yearBuilt: 2020,
    daysOnMarket: 5,
  },
  {
    id: 2,
    title: "Beachfront Villa",
    location: "Miami Beach, Florida",
    price: 3200000,
    image: "/beachfront-luxury-villa-palm-trees.jpg",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 5200,
    type: "Villa",
    amenities: ["Pool", "Beach Access", "Garage"],
    rating: 4.9,
    date: "2024-11-08",
    featured: true,
    description:
      "Luxurious beachfront villa with private access to pristine white sand beaches. Perfect for large families or entertaining.",
    yearBuilt: 2018,
    daysOnMarket: 12,
  },
  {
    id: 3,
    title: "Contemporary Family Home",
    location: "Suburb, Los Angeles",
    price: 1800000,
    image: "/contemporary-family-home-suburban.jpg",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 4100,
    type: "House",
    amenities: ["Gym", "Parking", "Backyard"],
    rating: 4.6,
    date: "2024-11-05",
    featured: false,
    description:
      "Beautiful contemporary home in a family-friendly neighborhood. Great schools, shopping, and parks nearby.",
    yearBuilt: 2015,
    daysOnMarket: 18,
  },
  {
    id: 4,
    title: "Luxury City Loft",
    location: "Financial District, San Francisco",
    price: 1950000,
    image: "/urban-luxury-loft-city-skyline.jpg",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    type: "Apartment",
    amenities: ["Pool", "Concierge", "Smart Home"],
    rating: 4.7,
    date: "2024-11-03",
    featured: true,
    description:
      "Modern loft in the heart of the Financial District with smart home technology and concierge services.",
    yearBuilt: 2019,
    daysOnMarket: 8,
  },
  {
    id: 5,
    title: "Historic Brownstone",
    location: "Brooklyn, New York",
    price: 2100000,
    image: "/historic-brownstone.png",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2400,
    type: "Townhouse",
    amenities: ["Parking", "Garden", "Historic"],
    rating: 4.5,
    date: "2024-11-01",
    featured: false,
    description: "Charming historic brownstone with original architectural details and a private garden.",
    yearBuilt: 1910,
    daysOnMarket: 25,
  },
  {
    id: 6,
    title: "Alpine Mountain Retreat",
    location: "Aspen, Colorado",
    price: 2800000,
    image: "/alpine-mountain-house-snowy-peaks.jpg",
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3600,
    type: "House",
    amenities: ["Fireplace", "Ski Access", "Wine Cellar"],
    rating: 4.8,
    date: "2024-10-30",
    featured: true,
    description: "Luxury mountain retreat with direct ski access and world-class amenities.",
    yearBuilt: 2017,
    daysOnMarket: 15,
  },
  {
    id: 7,
    title: "Modern Studio Apartment",
    location: "Capitol Hill, Seattle",
    price: 850000,
    image: "/modern-studio-apartment.png",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 600,
    type: "Apartment",
    amenities: ["Gym", "Parking", "Community"],
    rating: 4.4,
    date: "2024-10-28",
    featured: false,
    description: "Trendy studio apartment in vibrant Capitol Hill neighborhood with great nightlife and dining.",
    yearBuilt: 2021,
    daysOnMarket: 20,
  },
  {
    id: 8,
    title: "Waterfront Estate",
    location: "Lake Tahoe, California",
    price: 3500000,
    image: "/waterfront-estate-lake-view.jpg",
    bedrooms: 6,
    bathrooms: 5,
    sqft: 6800,
    type: "Villa",
    amenities: ["Beach Access", "Dock", "Guest House"],
    rating: 4.9,
    date: "2024-10-25",
    featured: true,
    description:
      "Stunning waterfront estate with panoramic lake views, private dock, and guest house for entertaining.",
    yearBuilt: 2016,
    daysOnMarket: 7,
  },
  {
    id: 9,
    title: "Eco-Friendly Cottage",
    location: "Portland, Oregon",
    price: 950000,
    image: "/eco-friendly-cottage-sustainable.jpg",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1200,
    type: "House",
    amenities: ["Solar Panels", "Garden", "Parking"],
    rating: 4.6,
    date: "2024-10-22",
    featured: false,
    description: "Sustainable eco-friendly cottage with solar panels and organic garden in peaceful Portland setting.",
    yearBuilt: 2022,
    daysOnMarket: 30,
  },
]
