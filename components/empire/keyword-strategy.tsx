"use client"

import { Search, TrendingUp, Hash, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const keywordTiers = [
  {
    tier: "Tier 1",
    label: "Money Keywords",
    description: "High-Value / High-Volume",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    keywords: [
      { term: "AI Workflow Automation", volume: "High", competition: "Medium" },
      { term: "Character Consistency System", volume: "Medium", competition: "Low" },
      { term: "Nano Banana Pro Automation", volume: "High", competition: "Low" },
      { term: "n8n Video Pipeline", volume: "Medium", competition: "Medium" },
      { term: "Generative Ad Operations", volume: "High", competition: "High" }
    ]
  },
  {
    tier: "Tier 2",
    label: "Expertise Keywords",
    description: "Niche / High Ticket",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
    keywords: [
      { term: "Higgsfield SoulID Setup", volume: "Low", competition: "Low" },
      { term: "AI UGC Factory", volume: "Medium", competition: "Medium" },
      { term: "Automated Content Engine", volume: "Medium", competition: "Medium" },
      { term: "Multimodal RAG Optimization", volume: "Low", competition: "Low" },
      { term: "Cinematic AI Production", volume: "Medium", competition: "Low" }
    ]
  },
  {
    tier: "Tier 3",
    label: "Brand Keywords",
    description: "Discovery / Long Tail",
    color: "text-fuchsia-400",
    bgColor: "bg-fuchsia-500/10",
    borderColor: "border-fuchsia-500/30",
    keywords: [
      { term: "AVATARARTS Automation", volume: "Low", competition: "None" },
      { term: "QuantumForgeLabs Consulting", volume: "Low", competition: "None" },
      { term: "AI Alchemy Workflow", volume: "Low", competition: "Low" },
      { term: "TrashCat Asset Generation", volume: "Low", competition: "None" }
    ]
  }
]

const volumeColors: Record<string, string> = {
  "High": "bg-emerald-500/20 text-emerald-400",
  "Medium": "bg-amber-500/20 text-amber-400",
  "Low": "bg-slate-500/20 text-slate-400"
}

const competitionColors: Record<string, string> = {
  "High": "bg-rose-500/20 text-rose-400",
  "Medium": "bg-amber-500/20 text-amber-400",
  "Low": "bg-emerald-500/20 text-emerald-400",
  "None": "bg-cyan-500/20 text-cyan-400"
}

export function KeywordStrategy() {
  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="rounded-lg bg-chart-3/10 p-2">
            <Search className="h-5 w-5 text-chart-3" />
          </div>
          Keyword Strategy
          <Badge variant="secondary" className="ml-2">SEO/AEO/GEO</Badge>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Prioritized keywords for AI Workflow Architect positioning
        </p>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-6">
          {keywordTiers.map((tier) => (
            <div key={tier.tier} className={`rounded-lg border ${tier.borderColor} ${tier.bgColor} p-4`}>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className={`${tier.bgColor} ${tier.color} border-0`}>
                    {tier.tier}
                  </Badge>
                  <span className="font-medium text-foreground">{tier.label}</span>
                </div>
                <span className="text-xs text-muted-foreground">{tier.description}</span>
              </div>
              <div className="space-y-2">
                {tier.keywords.map((keyword, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between rounded-lg bg-background/30 p-2.5 transition-all hover:bg-background/50"
                  >
                    <div className="flex items-center gap-2">
                      <Hash className={`h-3.5 w-3.5 ${tier.color}`} />
                      <span className="text-sm text-foreground">{keyword.term}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`text-xs ${volumeColors[keyword.volume]}`}>
                        Vol: {keyword.volume}
                      </Badge>
                      <Badge variant="outline" className={`text-xs ${competitionColors[keyword.competition]}`}>
                        Comp: {keyword.competition}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Profile Update Suggestion */}
        <div className="mt-6 rounded-lg border border-primary/30 bg-primary/10 p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 text-primary" />
            <div>
              <h4 className="font-medium text-primary">Profile Title Recommendation</h4>
              <p className="mt-1 text-sm text-foreground">
                <strong>New:</strong> AI Automation Engineer | Nano Banana Pro & n8n Specialist | Viral Content Architect
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Optimized for the "System Architect" persona - commands 3x-5x higher rates than "AI Artist / Prompt Engineer"
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
