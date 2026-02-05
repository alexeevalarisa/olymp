"use client"

import { ExternalLink, Building2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Event } from "@/lib/events-data"

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Card className="group h-full flex flex-col bg-card hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
      <CardContent className="pt-5 flex-1 flex flex-col gap-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {event.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {event.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {event.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs"
            >
              {tag}
            </Badge>
          ))}
          {event.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{event.tags.length - 3}
            </Badge>
          )}
        </div>

        <div className="flex items-start gap-2 text-xs text-muted-foreground mt-auto">
          <Building2 className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span className="line-clamp-1">{event.curator}</span>
        </div>

        <Button
          asChild
          size="sm"
          className="w-full mt-2"
        >
          <a
            href={event.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Подробнее на сайте {event.siteName}
            <ExternalLink className="ml-2 h-3.5 w-3.5" />
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}
