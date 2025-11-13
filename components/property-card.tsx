"use client"

import { useState } from "react"
import { Heart, MapPin, Maximize2, Star } from "lucide-react"

export default function PropertyCard({ property, onViewDetails }: { property: any; onViewDetails?: () => void }) {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted h-64">
        <img
          src={property.image || "/placeholder.svg"}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {property.featured && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
        <button
          onClick={() => setIsSaved(!isSaved)}
          className={`absolute top-4 left-4 p-2 rounded-full transition-all ${
            isSaved ? "bg-accent" : "bg-white/90 hover:bg-white"
          }`}
        >
          <Heart size={20} className={isSaved ? "fill-accent-foreground text-accent-foreground" : "text-foreground"} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title and Rating */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-foreground line-clamp-2 mb-1">{property.title}</h3>
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-accent text-accent" />
            <span className="text-sm font-semibold text-foreground">{property.rating}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2 mb-4 text-muted-foreground">
          <MapPin size={16} className="mt-0.5 flex-shrink-0" />
          <span className="text-sm">{property.location}</span>
        </div>

        {/* Price */}
        <div className="mb-4 pb-4 border-b border-border">
          <p className="text-2xl font-bold text-primary">${(property.price / 1000000).toFixed(1)}M</p>
          <p className="text-xs text-muted-foreground">${(property.price / property.sqft).toFixed(0)}/sqft</p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <p className="text-sm font-bold text-foreground">{property.bedrooms}</p>
            <p className="text-xs text-muted-foreground">Beds</p>
          </div>
          <div className="text-center border-l border-r border-border">
            <p className="text-sm font-bold text-foreground">{property.bathrooms}</p>
            <p className="text-xs text-muted-foreground">Baths</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-foreground">{(property.sqft / 1000).toFixed(1)}k</p>
            <p className="text-xs text-muted-foreground">Sqft</p>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {property.amenities.slice(0, 2).map((amenity: string, idx: number) => (
            <span key={idx} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
              {amenity}
            </span>
          ))}
          {property.amenities.length > 2 && (
            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
              +{property.amenities.length - 2}
            </span>
          )}
        </div>

        <button
          onClick={onViewDetails}
          className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <Maximize2 size={16} />
          View Details
        </button>
      </div>
    </div>
  )
}
