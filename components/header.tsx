"use client"

import { Heart, Bell, User, Search } from "lucide-react"

export default function Header({ onSearch, searchValue }: { onSearch?: (term: string) => void; searchValue?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <div className="text-xl font-bold text-primary">PropertyVue</div>
          </div>

          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search properties..."
                value={searchValue || ""}
                onChange={(e) => onSearch?.(e.target.value)}
                className="w-full px-4 py-2 pl-10 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search size={18} className="absolute left-3 top-2.5 text-muted-foreground" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Heart size={20} className="text-muted-foreground" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
              <Bell size={20} className="text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <User size={20} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
