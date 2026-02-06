"use client"

import { useState } from "react"
import { Header } from "@/components/empire/header"
import { StatsCards } from "@/components/empire/stats-cards"
import { AssetBrowser } from "@/components/empire/asset-browser"
import { EmpireSections } from "@/components/empire/empire-sections"
import { XEOMatrix } from "@/components/empire/xeo-matrix"
import { PlatformStrategy } from "@/components/empire/platform-strategy"
import { KeywordStrategy } from "@/components/empire/keyword-strategy"
import { PipelineStatus } from "@/components/empire/pipeline-status"
import { RepoOrganizer } from "@/components/empire/repo-organizer"
import { allAssets, videoAssets, audioAssets, documentAssets } from "@/lib/data/assets"

export default function EmpireDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const stats = {
    videos: videoAssets.length,
    audio: audioAssets.length,
    documents: documentAssets.length,
    totalAssets: allAssets.length
  }

  return (
    <div className="min-h-screen bg-background grid-pattern">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mb-8">
          <div className="rounded-xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  <span className="text-primary glow-text">AVATARARTS</span> Empire Command
                </h1>
                <p className="mt-1 text-muted-foreground">
                  AI Workflow Architect | Nano Banana Pro & n8n Specialist | Viral Content Architect
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Revenue Target</p>
                  <p className="text-2xl font-bold text-chart-3">$10K MRR</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">AEO Ranking</p>
                  <p className="text-2xl font-bold text-primary">Top 5%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="mb-8">
          <StatsCards stats={stats} />
        </section>

        {/* Tab Content */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* Empire Sections */}
            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">Revenue Engines</h2>
              <EmpireSections />
            </section>
            
            {/* XEO Matrix */}
            <section>
              <XEOMatrix />
            </section>
            
            {/* Platform Strategy */}
            <section>
              <PlatformStrategy />
            </section>
          </div>
        )}

        {activeTab === "assets" && (
          <div className="space-y-8">
            <AssetBrowser assets={allAssets} />
          </div>
        )}

        {activeTab === "strategy" && (
          <div className="space-y-8">
            <XEOMatrix />
            <KeywordStrategy />
            <PlatformStrategy />
          </div>
        )}

        {activeTab === "pipeline" && (
          <div className="space-y-8">
            <PipelineStatus />
            <RepoOrganizer />
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 border-t border-border/50 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
            <p>AVATARARTS Empire Command Center - 2026 Edition</p>
            <div className="flex items-center gap-4">
              <span>QuantumForgeLabs.org</span>
              <span>AvatarArts.org</span>
              <span>GPTJunkie.com</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
