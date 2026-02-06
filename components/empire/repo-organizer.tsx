"use client"

import { FolderTree, FileCode, AlertTriangle, CheckCircle, ArrowRight, GitBranch, Search } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const repoStats = {
  totalFiles: 395,
  pythonScripts: 287,
  duplicates: 42,
  needsReorg: 156,
  organized: 197
}

const folderStructure = [
  {
    name: "00_ACTIVE",
    path: "/Users/steven/AVATARARTS/00_ACTIVE",
    files: 45,
    status: "organized",
    subfolders: ["DEVELOPMENT", "CONTENT", "BUSINESS"]
  },
  {
    name: "01_TOOLS",
    path: "/Users/steven/AVATARARTS/01_TOOLS",
    files: 89,
    status: "organized",
    subfolders: ["scripts", "dashboards", "data", "AIDER_HARBOR"]
  },
  {
    name: "03_ARCHIVES",
    path: "/Users/steven/AVATARARTS/03_ARCHIVES",
    files: 156,
    status: "needs-review",
    subfolders: ["archive", "system", "ECOSYSTEM"]
  },
  {
    name: "04_WEBSITES",
    path: "/Users/steven/AVATARARTS/04_WEBSITES",
    files: 67,
    status: "organized",
    subfolders: ["ai-sites", "media", "disco"]
  },
  {
    name: "Automations",
    path: "/Users/steven/AVATARARTS/Automations",
    files: 234,
    status: "needs-review",
    subfolders: ["podcastfy-main", "sunova-mcp-main", "DIY-Podcast-Generator-main"]
  },
  {
    name: "pythons",
    path: "/Users/steven/AVATARARTS/pythons",
    files: 287,
    status: "duplicates",
    subfolders: []
  }
]

const statusConfig = {
  organized: { icon: CheckCircle, color: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30", label: "Organized" },
  "needs-review": { icon: AlertTriangle, color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30", label: "Needs Review" },
  duplicates: { icon: GitBranch, color: "text-rose-400", bgColor: "bg-rose-500/10", borderColor: "border-rose-500/30", label: "Has Duplicates" }
}

export function RepoOrganizer() {
  const organizedPercent = Math.round((repoStats.organized / repoStats.totalFiles) * 100)
  
  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="rounded-lg bg-chart-4/10 p-2">
              <FolderTree className="h-5 w-5 text-chart-4" />
            </div>
            Repository Organizer
            <Badge variant="secondary" className="ml-2">{repoStats.totalFiles} files</Badge>
          </CardTitle>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Search className="h-4 w-4" />
            Scan Now
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Semantic file system analysis and intelligent reorganization
        </p>
      </CardHeader>
      <CardContent className="p-4">
        {/* Stats Overview */}
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-cyan-400">{repoStats.pythonScripts}</p>
            <p className="text-xs text-muted-foreground">Python Scripts</p>
          </div>
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-rose-400">{repoStats.duplicates}</p>
            <p className="text-xs text-muted-foreground">Duplicates Found</p>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-amber-400">{repoStats.needsReorg}</p>
            <p className="text-xs text-muted-foreground">Needs Reorganization</p>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-emerald-400">{organizedPercent}%</p>
            <p className="text-xs text-muted-foreground">Organization Score</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall Organization Progress</span>
            <span className="text-emerald-400">{repoStats.organized} / {repoStats.totalFiles} files</span>
          </div>
          <Progress value={organizedPercent} className="h-2" />
        </div>
        
        {/* Folder Structure */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Directory Structure</h4>
          {folderStructure.map((folder) => {
            const config = statusConfig[folder.status as keyof typeof statusConfig]
            const StatusIcon = config.icon
            
            return (
              <div
                key={folder.name}
                className={`group rounded-lg border ${config.borderColor} ${config.bgColor} p-3 transition-all hover:shadow-md`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg ${config.bgColor} p-1.5`}>
                      <FolderTree className={`h-4 w-4 ${config.color}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-medium text-foreground">{folder.name}</span>
                        <Badge variant="outline" className={`${config.bgColor} ${config.color} border-0 text-xs`}>
                          {config.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-mono">{folder.path}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{folder.files} files</p>
                      <p className="text-xs text-muted-foreground">{folder.subfolders.length} subfolders</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {folder.subfolders.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {folder.subfolders.map((sub) => (
                      <Badge key={sub} variant="outline" className="bg-background/30 text-xs text-muted-foreground">
                        {sub}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        
        {/* Actions */}
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <Button variant="outline" className="justify-start gap-2 border-emerald-500/30 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500/10">
            <CheckCircle className="h-4 w-4" />
            Auto-Organize
          </Button>
          <Button variant="outline" className="justify-start gap-2 border-rose-500/30 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10">
            <GitBranch className="h-4 w-4" />
            Remove Duplicates
          </Button>
          <Button variant="outline" className="justify-start gap-2 border-cyan-500/30 bg-cyan-500/5 text-cyan-400 hover:bg-cyan-500/10">
            <FileCode className="h-4 w-4" />
            Generate Tags
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
