"use client"

import { Globe, ArrowUpRight, Star, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const platforms = [
  {
    name: "Contra",
    focus: "Visual-first, commission-free",
    bestFor: "DEO/AEO visual services, AI UGC",
    rate: "$50-100/hr",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    priority: "High",
    url: "https://contra.com"
  },
  {
    name: "Braintrust",
    focus: "High-end enterprise talent",
    bestFor: "GEO, LLM infrastructure, RAG patching",
    rate: "$150+/hr",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    priority: "High",
    url: "https://braintrust.com"
  },
  {
    name: "Toptal",
    focus: "Vetted talent network",
    bestFor: "Complex automation (n8n/ComfyUI)",
    rate: "$100-200/hr",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
    priority: "Medium",
    url: "https://toptal.com"
  },
  {
    name: "Upwork",
    focus: "Volume & visibility",
    bestFor: "Initial cash flow, loss leaders",
    rate: "$30-75/hr",
    color: "text-lime-400",
    bgColor: "bg-lime-500/10",
    borderColor: "border-lime-500/30",
    priority: "Active",
    url: "https://upwork.com"
  },
  {
    name: "Fiverr",
    focus: "Productized services",
    bestFor: "Quick turnaround gigs",
    rate: "$25-50/hr",
    color: "text-fuchsia-400",
    bgColor: "bg-fuchsia-500/10",
    borderColor: "border-fuchsia-500/30",
    priority: "Active",
    url: "https://fiverr.com"
  }
]

const priorityColors: Record<string, string> = {
  "High": "bg-emerald-500/20 text-emerald-400",
  "Medium": "bg-amber-500/20 text-amber-400",
  "Active": "bg-cyan-500/20 text-cyan-400",
  "Low": "bg-slate-500/20 text-slate-400"
}

export function PlatformStrategy() {
  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="rounded-lg bg-primary/10 p-2">
            <Globe className="h-5 w-5 text-primary" />
          </div>
          Platform Strategy
          <Badge variant="secondary" className="ml-2">5 Platforms</Badge>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Multi-platform monetization matrix for maximum revenue capture
        </p>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-3">
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className={`group flex items-center justify-between rounded-lg border ${platform.borderColor} ${platform.bgColor} p-4 transition-all hover:scale-[1.01] hover:shadow-lg`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${platform.bgColor}`}>
                  <span className={`text-lg font-bold ${platform.color}`}>
                    {platform.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">{platform.name}</h3>
                    <Badge variant="outline" className={priorityColors[platform.priority]}>
                      {platform.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{platform.focus}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className={`font-bold ${platform.color}`}>{platform.rate}</p>
                  <p className="text-xs text-muted-foreground">{platform.bestFor}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                  asChild
                >
                  <a href={platform.url} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Revenue Tactics */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-emerald-400" />
              <h4 className="font-medium text-emerald-400">White Hat (Equity)</h4>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Deep citations, guest posting, free tools (Audit Tool) - Long-term authority building
            </p>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-amber-400" />
              <h4 className="font-medium text-amber-400">Grey Hat (Arbitrage)</h4>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Parasite SEO (LinkedIn/Medium), Pinterest backlink automation - Traffic funneling
            </p>
          </div>
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-rose-400" />
              <h4 className="font-medium text-rose-400">Black Hat (Burn & Churn)</h4>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              PBNs, Ads Arbitrage - Short-term ranking spikes (use with caution)
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
