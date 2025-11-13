"use client"

import { useState } from "react"
import { X, Heart, Share2, Phone, Mail, MapPin } from "lucide-react"

export default function PropertyDetailsModal({ property, onClose }: { property: any; onClose: () => void }) {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
          <h2 className="text-2xl font-bold text-foreground">{property.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={24} className="text-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden bg-muted">
            <img
              src={property.image || "/placeholder.svg"}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            {property.featured && (
              <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-semibold">
                Featured
              </div>
            )}
          </div>

          {/* Price and Main Info */}
          <div className="space-y-4">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">${(property.price / 1000000).toFixed(2)}M</p>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={18} />
                <span className="text-lg">{property.location}</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="p-4 bg-secondary/20 rounded-lg">
                <p className="text-2xl font-bold text-foreground">{property.bedrooms}</p>
                <p className="text-sm text-muted-foreground">Bedrooms</p>
              </div>
              <div className="p-4 bg-secondary/20 rounded-lg">
                <p className="text-2xl font-bold text-foreground">{property.bathrooms}</p>
                <p className="text-sm text-muted-foreground">Bathrooms</p>
              </div>
              <div className="p-4 bg-secondary/20 rounded-lg">
                <p className="text-2xl font-bold text-foreground">{(property.sqft / 1000).toFixed(1)}k</p>
                <p className="text-sm text-muted-foreground">Sqft</p>
              </div>
              <div className="p-4 bg-secondary/20 rounded-lg">
                <p className="text-2xl font-bold text-foreground">{property.rating}</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">About This Property</h3>
            <p className="text-muted-foreground leading-relaxed">{property.description}</p>
          </div>

          {/* Property Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Property Type</h3>
              <p className="text-muted-foreground">{property.type}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Year Built</h3>
              <p className="text-muted-foreground">{property.yearBuilt}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Days on Market</h3>
              <p className="text-muted-foreground">{property.daysOnMarket} days</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Price per Sqft</h3>
              <p className="text-muted-foreground">${(property.price / property.sqft).toFixed(0)}/sqft</p>
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity: string, idx: number) => (
                <span key={idx} className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm">
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <button
              onClick={() => setIsSaved(!isSaved)}
              className={`flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                isSaved
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <Heart size={20} className={isSaved ? "fill-current" : ""} />
              {isSaved ? "Saved" : "Save"}
            </button>
            <button className="flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
              <Share2 size={20} />
              Share
            </button>
            <button className="flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
              <Phone size={20} />
              Contact
            </button>
          </div>

          {/* Agent Info */}
          <div className="p-4 bg-secondary/20 rounded-lg space-y-3">
            <h3 className="font-semibold text-foreground">Agent Information</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground">John Smith</p>
                <p className="text-sm text-muted-foreground">Licensed Real Estate Agent</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                  <Phone size={20} className="text-primary" />
                </button>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                  <Mail size={20} className="text-primary" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
