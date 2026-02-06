"use client"

import { Workflow, Play, Pause, CheckCircle, AlertCircle, Clock, RefreshCw, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const pipelines = [
  {
    id: "reddit-shorts",
    name: "Reddit to YouTube Shorts",
    description: "Script mining from r/getmotivated, r/todayilearned",
    status: "active",
    progress: 67,
    lastRun: "2 hours ago",
    nextRun: "In 4 hours",
    stats: { processed: 145, queued: 23, errors: 2 }
  },
  {
    id: "nano-banana",
    name: "Nano Banana Pro Pipeline",
    description: "Viral slideshow generation with character consistency",
    status: "idle",
    progress: 100,
    lastRun: "1 day ago",
    nextRun: "Manual trigger",
    stats: { processed: 89, queued: 0, errors: 0 }
  },
  {
    id: "podcast-gen",
    name: "Podcastfy Generator",
    description: "NotebookLM-style audio content creation",
    status: "active",
    progress: 34,
    lastRun: "30 min ago",
    nextRun: "In 2 hours",
    stats: { processed: 12, queued: 8, errors: 0 }
  },
  {
    id: "seo-content",
    name: "AEO Content Engine",
    description: "JSON-LD schema generation for AI search ranking",
    status: "paused",
    progress: 0,
    lastRun: "3 days ago",
    nextRun: "Paused",
    stats: { processed: 234, queued: 45, errors: 5 }
  }
]

const statusConfig = {
  active: { icon: Play, color: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30", label: "Running" },
  idle: { icon: CheckCircle, color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-500/30", label: "Idle" },
  paused: { icon: Pause, color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30", label: "Paused" },
  error: { icon: AlertCircle, color: "text-rose-400", bgColor: "bg-rose-500/10", borderColor: "border-rose-500/30", label: "Error" }
}

export function PipelineStatus() {
  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="rounded-lg bg-accent/10 p-2">
              <Workflow className="h-5 w-5 text-accent" />
            </div>
            Automation Pipelines
            <Badge variant="secondary" className="ml-2">Apify Integration</Badge>
          </CardTitle>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <RefreshCw className="h-4 w-4" />
            Sync All
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Content generation and distribution automation status
        </p>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-4">
          {pipelines.map((pipeline) => {
            const config = statusConfig[pipeline.status as keyof typeof statusConfig]
            const StatusIcon = config.icon
            
            return (
              <div
                key={pipeline.id}
                className={`rounded-lg border ${config.borderColor} ${config.bgColor} p-4 transition-all hover:shadow-lg`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`rounded-lg ${config.bgColor} p-2`}>
                      <StatusIcon className={`h-5 w-5 ${config.color}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{pipeline.name}</h3>
                        <Badge variant="outline" className={`${config.bgColor} ${config.color} border-0 text-xs`}>
                          {config.label}
                        </Badge>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{pipeline.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {pipeline.status === "active" ? (
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-amber-400 hover:bg-amber-500/10">
                        <Pause className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-emerald-400 hover:bg-emerald-500/10">
                        <Play className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                
                {pipeline.status === "active" && (
                  <div className="mt-3">
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className={config.color}>{pipeline.progress}%</span>
                    </div>
                    <Progress value={pipeline.progress} className="h-1.5" />
                  </div>
                )}
                
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      Last: {pipeline.lastRun}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <ArrowRight className="h-3 w-3" />
                      Next: {pipeline.nextRun}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-emerald-400">{pipeline.stats.processed} processed</span>
                    <span className="text-amber-400">{pipeline.stats.queued} queued</span>
                    {pipeline.stats.errors > 0 && (
                      <span className="text-rose-400">{pipeline.stats.errors} errors</span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Quick Actions */}
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <Button variant="outline" className="justify-start gap-2 border-primary/30 bg-primary/5 text-primary hover:bg-primary/10">
            <Play className="h-4 w-4" />
            Run All Pipelines
          </Button>
          <Button variant="outline" className="justify-start gap-2 border-amber-500/30 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10">
            <Pause className="h-4 w-4" />
            Pause Active
          </Button>
          <Button variant="outline" className="justify-start gap-2 border-cyan-500/30 bg-cyan-500/5 text-cyan-400 hover:bg-cyan-500/10">
            <RefreshCw className="h-4 w-4" />
            Reset Queues
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
