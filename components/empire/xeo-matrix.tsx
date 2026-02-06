"use client"

import { Target, Brain, Smartphone, PlayCircle, Zap, Shield, Lock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const xeoData = [
  {
    code: "AEO",
    name: "Answer Engine Optimization",
    icon: Target,
    focus: "Perplexity, SearchGPT, Claude",
    tactics: "Entity-based authority; being the cited source for answers",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30"
  },
  {
    code: "GEO",
    name: "Generative Engine Optimization",
    icon: Brain,
    focus: "LLM Training Weights / RAG",
    tactics: "Brand sentiment management; hallucination patching for enterprises",
    color: "text-fuchsia-400",
    bgColor: "bg-fuchsia-500/10",
    borderColor: "border-fuchsia-500/30"
  },
  {
    code: "DEO",
    name: "Device Engine Optimization",
    icon: Smartphone,
    focus: "Siri, Google Circle to Search",
    tactics: "Multi-modal optimization (metadata for video/visual search)",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30"
  },
  {
    code: "REO",
    name: "Recommendation Engine Optimization",
    icon: PlayCircle,
    focus: "TikTok, YouTube, Reels, Dark Social",
    tactics: "High velocity & retention content; optimizing for private sharing",
    color: "text-rose-400",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/30"
  },
  {
    code: "EEO",
    name: "Experience Engine Optimization",
    icon: Zap,
    focus: "Core Web Vitals (INP)",
    tactics: "Reducing frustration signals; creating immediate experience wins",
    color: "text-lime-400",
    bgColor: "bg-lime-500/10",
    borderColor: "border-lime-500/30"
  },
  {
    code: "LEO",
    name: "Legal & Ethical Optimization",
    icon: Shield,
    focus: "C2PA, Content Authenticity",
    tactics: "Human-in-the-loop metadata to avoid AI-spam penalties",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30"
  },
  {
    code: "PEO",
    name: "Privacy Engine Optimization",
    icon: Lock,
    focus: "1st Party Data",
    tactics: "Moving from pixels to login-based lead magnets (sovereign data)",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/30"
  }
]

export function XEOMatrix() {
  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="rounded-lg bg-accent/10 p-2">
            <Target className="h-5 w-5 text-accent" />
          </div>
          XEO Optimization Framework
          <Badge variant="secondary" className="ml-2">7 Pillars</Badge>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Multi-pillar optimization strategy for ranking in the top 1-5% of AI search results
        </p>
      </CardHeader>
      <CardContent className="p-4">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {xeoData.map((item) => (
            <div
              key={item.code}
              className={`group rounded-lg border ${item.borderColor} ${item.bgColor} p-4 transition-all hover:scale-[1.02] hover:shadow-lg`}
            >
              <div className="flex items-center gap-3">
                <div className={`rounded-lg ${item.bgColor} p-2`}>
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                  <Badge className={`${item.bgColor} ${item.color} border-0 font-mono text-xs`}>
                    {item.code}
                  </Badge>
                  <p className="mt-1 text-sm font-medium text-foreground">{item.name}</p>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Focus</p>
                  <p className="text-xs text-foreground">{item.focus}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Tactics</p>
                  <p className="text-xs text-foreground/80">{item.tactics}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
