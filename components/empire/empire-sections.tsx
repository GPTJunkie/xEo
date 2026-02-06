"use client"

import { DollarSign, ShoppingBag, Lightbulb, Code, ArrowRight, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const sections = [
  {
    id: "cash-flow",
    title: "Active Revenue",
    subtitle: "Immediate Cash Flow",
    icon: DollarSign,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-l-emerald-500",
    items: [
      { name: "Upwork Automation System", status: "Active", path: "/UPWORK_EMPIRE_ACTIVATION" },
      { name: "CodeCanyon Top 20 Candidates", status: "Ready", path: "/REVENUE_LAUNCH_2026/01_PRODUCTS" },
      { name: "Fiverr Gig Templates", status: "Draft", path: "/FIVERR_TEMPLATES" }
    ],
    stats: { active: 2, potential: "$5K/mo" }
  },
  {
    id: "passive-income",
    title: "Passive Income",
    subtitle: "Automated Storefronts",
    icon: ShoppingBag,
    color: "text-fuchsia-400",
    bgColor: "bg-fuchsia-500/10",
    borderColor: "border-l-fuchsia-500",
    items: [
      { name: "Etsy POD Factory", status: "Active", path: "/Pictures/etsy" },
      { name: "Music Licensing Assets", status: "Production", path: "/Music/nocTurneMeLoDieS" },
      { name: "Video Marketing Assets", status: "Ready", path: "/Movies/Ai-Art-Mp4" },
      { name: "Redbubble Design Empire", status: "Active", path: "/REDBUBBLE_DESIGN_EMPIRE_2025" }
    ],
    stats: { active: 4, potential: "$3K/mo" }
  },
  {
    id: "ip-vault",
    title: "Intellectual Property",
    subtitle: "High-Value Assets",
    icon: Lightbulb,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-l-amber-500",
    items: [
      { name: "DNA Cold Case AI Source", status: "Vault", path: "/DNA_COLD_CASE_AI" },
      { name: "NotebookLM Books & Scripts", status: "Ready", path: "/NotebookLM" },
      { name: "Course Video Assets (4hr)", status: "Production", path: "/AI_TOOLS/Ai-Empire" },
      { name: "TrashCat Brand Assets", status: "Active", path: "/TrashCat" }
    ],
    stats: { active: 4, potential: "$10K+" }
  },
  {
    id: "software",
    title: "Software Products",
    subtitle: "SaaS & Tools",
    icon: Code,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-l-cyan-500",
    items: [
      { name: "Retention Suite SaaS", status: "Development", path: "/retention-suite-complete" },
      { name: "Python Script Arsenal (395+)", status: "Ready", path: "/pythons" },
      { name: "Sunova MCP Visualizer", status: "Production", path: "/sunova-mcp-main" },
      { name: "Podcastfy Generator", status: "Ready", path: "/podcastfy-main" }
    ],
    stats: { active: 4, potential: "$8K/mo" }
  }
]

const statusColors: Record<string, string> = {
  "Active": "bg-emerald-500/20 text-emerald-400",
  "Ready": "bg-cyan-500/20 text-cyan-400",
  "Production": "bg-amber-500/20 text-amber-400",
  "Development": "bg-violet-500/20 text-violet-400",
  "Draft": "bg-slate-500/20 text-slate-400",
  "Vault": "bg-fuchsia-500/20 text-fuchsia-400"
}

export function EmpireSections() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {sections.map((section) => (
        <Card 
          key={section.id} 
          className={`border-l-4 ${section.borderColor} bg-card/30 backdrop-blur-sm transition-all hover:bg-card/50`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`rounded-lg ${section.bgColor} p-2`}>
                  <section.icon className={`h-5 w-5 ${section.color}`} />
                </div>
                <div>
                  <CardTitle className="text-lg text-foreground">{section.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">{section.subtitle}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${section.color}`}>{section.stats.potential}</p>
                <p className="text-xs text-muted-foreground">{section.stats.active} streams</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {section.items.map((item, idx) => (
              <div 
                key={idx}
                className="group flex items-center justify-between rounded-lg border border-border/30 bg-background/20 p-2.5 transition-all hover:border-border/60 hover:bg-background/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`h-1.5 w-1.5 rounded-full ${section.bgColor.replace('/10', '')}`} />
                  <span className="truncate text-sm text-foreground">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`text-xs ${statusColors[item.status]}`}>
                    {item.status}
                  </Badge>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="h-7 w-7 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="mt-2 w-full justify-between text-xs text-muted-foreground hover:text-foreground">
              View all {section.title.toLowerCase()} assets
              <ArrowRight className="h-3 w-3" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
