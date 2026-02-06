"use client"

import { useState, useMemo } from "react"
import { Video, Music, FileText, Search, Filter, Grid, List, Play, Download, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { type Asset } from "@/lib/data/assets"

interface AssetBrowserProps {
  assets: Asset[]
}

const typeIcons = {
  video: Video,
  audio: Music,
  document: FileText,
  image: FileText,
  other: FileText
}

const typeColors = {
  video: "bg-chart-1/20 text-chart-1 border-chart-1/30",
  audio: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  document: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  image: "bg-chart-4/20 text-chart-4 border-chart-4/30",
  other: "bg-muted text-muted-foreground border-border"
}

const categoryColors: Record<string, string> = {
  "Training": "bg-emerald-500/20 text-emerald-400",
  "Music Video": "bg-fuchsia-500/20 text-fuchsia-400",
  "Podcast": "bg-amber-500/20 text-amber-400",
  "Demo": "bg-sky-500/20 text-sky-400",
  "Animation": "bg-violet-500/20 text-violet-400",
  "Jingle": "bg-rose-500/20 text-rose-400",
  "Music": "bg-pink-500/20 text-pink-400",
  "Strategy": "bg-cyan-500/20 text-cyan-400",
  "Market Research": "bg-orange-500/20 text-orange-400",
  "Execution": "bg-lime-500/20 text-lime-400",
  "SEO": "bg-teal-500/20 text-teal-400",
  "Freelance": "bg-indigo-500/20 text-indigo-400",
  "Development": "bg-blue-500/20 text-blue-400",
  "Tools": "bg-purple-500/20 text-purple-400",
  "E-commerce": "bg-green-500/20 text-green-400",
  "AI Prompts": "bg-red-500/20 text-red-400",
}

export function AssetBrowser({ assets }: AssetBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchesSearch = asset.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           asset.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           asset.path.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = selectedType === "all" || asset.type === selectedType
      return matchesSearch && matchesType
    })
  }, [assets, searchQuery, selectedType])

  const categories = useMemo(() => {
    const cats = new Set(assets.map(a => a.category))
    return Array.from(cats).sort()
  }, [assets])

  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="rounded-lg bg-primary/10 p-2">
              <Grid className="h-5 w-5 text-primary" />
            </div>
            Asset Browser
            <Badge variant="secondary" className="ml-2">
              {filteredAssets.length} items
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search assets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background/50"
              />
            </div>
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              className="shrink-0"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              className="shrink-0"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <Tabs value={selectedType} onValueChange={setSelectedType} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-muted/50">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All
            </TabsTrigger>
            <TabsTrigger value="video" className="data-[state=active]:bg-chart-1 data-[state=active]:text-primary-foreground">
              <Video className="mr-1 h-3 w-3" />
              Video
            </TabsTrigger>
            <TabsTrigger value="audio" className="data-[state=active]:bg-chart-2 data-[state=active]:text-primary-foreground">
              <Music className="mr-1 h-3 w-3" />
              Audio
            </TabsTrigger>
            <TabsTrigger value="document" className="data-[state=active]:bg-chart-3 data-[state=active]:text-primary-foreground">
              <FileText className="mr-1 h-3 w-3" />
              Docs
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedType} className="mt-4">
            {viewMode === "grid" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredAssets.map((asset) => {
                  const Icon = typeIcons[asset.type]
                  return (
                    <div
                      key={asset.id}
                      className={`group relative overflow-hidden rounded-lg border ${typeColors[asset.type]} p-4 transition-all hover:scale-[1.02] hover:shadow-lg`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`rounded-lg p-2 ${asset.type === 'video' ? 'bg-chart-1/20' : asset.type === 'audio' ? 'bg-chart-2/20' : 'bg-chart-3/20'}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium text-sm text-foreground" title={asset.filename}>
                              {asset.filename.length > 25 ? asset.filename.substring(0, 25) + "..." : asset.filename}
                            </p>
                            <p className="text-xs text-muted-foreground">{asset.size}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1">
                        <Badge variant="outline" className={categoryColors[asset.category] || "bg-muted text-muted-foreground"}>
                          {asset.category}
                        </Badge>
                        {asset.duration && (
                          <Badge variant="outline" className="bg-background/50 text-xs">
                            {asset.duration}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-2 truncate text-xs text-muted-foreground font-mono" title={asset.path}>
                        {asset.path}
                      </p>
                      <div className="mt-3 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        {(asset.type === "video" || asset.type === "audio") && (
                          <Button size="sm" variant="secondary" className="h-7 text-xs">
                            <Play className="mr-1 h-3 w-3" />
                            Preview
                          </Button>
                        )}
                        <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                          <ExternalLink className="mr-1 h-3 w-3" />
                          Open
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredAssets.map((asset) => {
                  const Icon = typeIcons[asset.type]
                  return (
                    <div
                      key={asset.id}
                      className="group flex items-center gap-4 rounded-lg border border-border/50 bg-card/30 p-3 transition-all hover:bg-card/60"
                    >
                      <div className={`rounded-lg p-2 ${asset.type === 'video' ? 'bg-chart-1/20' : asset.type === 'audio' ? 'bg-chart-2/20' : 'bg-chart-3/20'}`}>
                        <Icon className={`h-5 w-5 ${asset.type === 'video' ? 'text-chart-1' : asset.type === 'audio' ? 'text-chart-2' : 'text-chart-3'}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-foreground">{asset.filename}</p>
                        <p className="truncate text-xs text-muted-foreground font-mono">{asset.path}</p>
                      </div>
                      <Badge variant="outline" className={categoryColors[asset.category] || "bg-muted text-muted-foreground"}>
                        {asset.category}
                      </Badge>
                      <div className="text-right text-sm">
                        <p className="text-foreground">{asset.size}</p>
                        {asset.duration && <p className="text-xs text-muted-foreground">{asset.duration}</p>}
                      </div>
                      <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
