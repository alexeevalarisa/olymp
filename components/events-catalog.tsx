"use client"

import { useState, useMemo } from "react"
import { Search, X, Trophy, Target, Palette, Zap, Lightbulb, FlaskConical, BookOpen } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EventCard } from "@/components/event-card"
import {
  events,
  categoryNames,
  categoryDescriptions,
  type EventCategory,
} from "@/lib/events-data"

const categories: EventCategory[] = [
  "olympiads",
  "championships",
  "festivals",
  "competitions",
  "projects",
  "conferences",
  "other",
]

const categoryIcons: Record<EventCategory, typeof Trophy> = {
  olympiads: Trophy,
  championships: Target,
  festivals: Palette,
  competitions: Zap,
  projects: Lightbulb,
  conferences: FlaskConical,
  other: BookOpen,
}

const categoryColors: Record<EventCategory, string> = {
  olympiads: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  championships: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  festivals: "bg-pink-500/10 text-pink-600 border-pink-500/20",
  competitions: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  projects: "bg-violet-500/10 text-violet-600 border-violet-500/20",
  conferences: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20",
  other: "bg-slate-500/10 text-slate-600 border-slate-500/20",
}

export function EventsCatalog() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | "all">("all")

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        searchQuery === "" ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )

      const matchesCategory =
        selectedCategory === "all" || event.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  const eventsByCategory = useMemo(() => {
    if (selectedCategory !== "all") {
      return { [selectedCategory]: filteredEvents }
    }

    return categories.reduce(
      (acc, category) => {
        const categoryEvents = filteredEvents.filter(
          (event) => event.category === category
        )
        if (categoryEvents.length > 0) {
          acc[category] = categoryEvents
        }
        return acc
      },
      {} as Record<EventCategory, typeof filteredEvents>
    )
  }, [filteredEvents, selectedCategory])

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
  }

  const hasActiveFilters = searchQuery !== "" || selectedCategory !== "all"

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Поиск мероприятия..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 h-12 text-base bg-card border-border/50 focus:border-primary rounded-xl"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={() => setSearchQuery("")}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedCategory === "all"
              ? "bg-foreground text-background"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Все
          <span className="ml-1.5 opacity-70">{events.length}</span>
        </button>
        {categories.map((category) => {
          const Icon = categoryIcons[category]
          const count = events.filter((e) => e.category === category).length
          const isSelected = selectedCategory === category
          
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? "bg-foreground text-background"
                  : `${categoryColors[category]} hover:opacity-80`
              }`}
            >
              <Icon className="h-4 w-4" />
              {categoryNames[category]}
              <span className="opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex items-center justify-center gap-3">
          <Badge variant="secondary" className="text-sm py-1 px-3">
            Найдено: {filteredEvents.length}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            Сбросить
          </Button>
        </div>
      )}

      {/* Events */}
      {Object.entries(eventsByCategory).length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Ничего не найдено
          </h3>
          <p className="text-muted-foreground mb-4">
            Попробуй изменить параметры поиска
          </p>
          <Button variant="outline" onClick={clearFilters} className="bg-transparent">
            Сбросить фильтры
          </Button>
        </div>
      ) : (
        <div className="space-y-16">
          {Object.entries(eventsByCategory).map(([category, categoryEvents]) => {
            const Icon = categoryIcons[category as EventCategory]
            
            return (
              <section key={category}>
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-3 rounded-xl ${categoryColors[category as EventCategory]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {categoryNames[category as EventCategory]}
                    </h2>
                    <p className="text-muted-foreground mt-1">
                      {categoryDescriptions[category as EventCategory]}
                    </p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
