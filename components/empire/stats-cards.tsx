"use client"

import { Video, Music, FileText, Folder, TrendingUp, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardsProps {
  stats: {
    videos: number
    audio: number
    documents: number
    totalAssets: number
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Video Assets",
      value: stats.videos,
      icon: Video,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
      borderColor: "border-l-chart-1"
    },
    {
      title: "Audio Files",
      value: stats.audio,
      icon: Music,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
      borderColor: "border-l-chart-2"
    },
    {
      title: "Documents",
      value: stats.documents,
      icon: FileText,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      borderColor: "border-l-chart-3"
    },
    {
      title: "Total Assets",
      value: stats.totalAssets,
      icon: Folder,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
      borderColor: "border-l-chart-4"
    },
    {
      title: "Revenue Potential",
      value: "$10K+",
      icon: DollarSign,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      borderColor: "border-l-chart-3",
      isText: true
    },
    {
      title: "AEO Ranking",
      value: "Top 5%",
      icon: TrendingUp,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
      borderColor: "border-l-chart-1",
      isText: true
    }
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {cards.map((card) => (
        <Card 
          key={card.title} 
          className={`border-l-4 ${card.borderColor} bg-card/50 backdrop-blur-sm transition-all hover:scale-105 hover:bg-card/80`}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className={`rounded-lg p-2 ${card.bgColor}`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">
                {card.isText ? card.value : card.value.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">{card.title}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
