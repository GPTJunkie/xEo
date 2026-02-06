// AVATARARTS Empire Asset Data - Parsed from CSV scans

export interface Asset {
  id: string
  filename: string
  type: "video" | "audio" | "document" | "image" | "other"
  size: string
  duration?: string
  createdAt: string
  path: string
  category: string
  status: "ready" | "processing" | "archived"
}

export interface AssetStats {
  totalAssets: number
  totalSize: string
  byType: Record<string, number>
  byCategory: Record<string, number>
}

// Video Assets from AVATARARTS scan
export const videoAssets: Asset[] = [
  { id: "v001", filename: "Digital_Empire_Blueprint.mp4", type: "video", size: "43.43 MB", duration: "6:50", createdAt: "2026-01-14", path: "/AI_TOOLS/Ai-Empire", category: "Training", status: "ready" },
  { id: "v002", filename: "Winning_the_SEO_Game_2025.mp4", type: "video", size: "45.11 MB", duration: "7:07", createdAt: "2026-01-14", path: "/AI_TOOLS/Ai-Empire", category: "Training", status: "ready" },
  { id: "v003", filename: "NotebookLM FULL COURSE 4 HOURS.mp4", type: "video", size: "84.48 MB", duration: "4:02:34", createdAt: "2026-01-14", path: "/AI_TOOLS/NOTEBOOKLLM-4hr", category: "Training", status: "ready" },
  { id: "v004", filename: "MoonlitWhispersAndRaccoonTunes.mp4", type: "video", size: "6.06 MB", duration: "3:48", createdAt: "2026-01-17", path: "/disco/mp3/Willow_whispers", category: "Music Video", status: "ready" },
  { id: "v005", filename: "TrashRoyaltyAnthem.mp4", type: "video", size: "6.66 MB", duration: "3:59", createdAt: "2026-01-17", path: "/disco/mp3/Kings and Queens", category: "Music Video", status: "ready" },
  { id: "v006", filename: "WillowWhispers.MP4", type: "video", size: "13.73 MB", duration: "3:57", createdAt: "2026-01-17", path: "/ai-sites/media/disco", category: "Music Video", status: "ready" },
  { id: "v007", filename: "RaccoonRockstarRiot.mp4", type: "video", size: "12.40 MB", duration: "Unknown", createdAt: "2026-01-17", path: "/ai-sites/media/disco/mp3", category: "Music Video", status: "ready" },
  { id: "v008", filename: "podcast_video.mp4", type: "video", size: "12.46 MB", duration: "8:43", createdAt: "2026-01-17", path: "/DIY-Podcast-Generator-main/demo", category: "Podcast", status: "ready" },
  { id: "v009", filename: "demo.mp4", type: "video", size: "17.17 MB", duration: "1:31", createdAt: "2026-01-17", path: "/SurfSense-main/surfsense_web/public", category: "Demo", status: "ready" },
  { id: "v010", filename: "orb.mp4", type: "video", size: "13.00 MB", duration: "0:20", createdAt: "2026-01-17", path: "/PageLM-main/frontend/public/voice", category: "Animation", status: "ready" },
  { id: "v011", filename: "AncestralGrooveChronicles.mp4", type: "video", size: "3.67 MB", duration: "2:10", createdAt: "2026-01-17", path: "/disco/mp3/The Sound of Ancestors", category: "Music Video", status: "ready" },
  { id: "v012", filename: "WhisperingWillowWaltz.mp4", type: "video", size: "4.43 MB", duration: "2:49", createdAt: "2026-01-17", path: "/disco/mp3/Willow_whispers-duo-v4", category: "Music Video", status: "ready" },
  { id: "v013", filename: "JunkyardSymphonyMagic.mp4", type: "video", size: "4.94 MB", duration: "3:10", createdAt: "2026-01-17", path: "/disco/mp3/Junkyard Symphony", category: "Music Video", status: "ready" },
  { id: "v014", filename: "TrashyMoonlightSerenade.mp4", type: "video", size: "6.25 MB", duration: "3:46", createdAt: "2026-01-17", path: "/disco/mp3/Royalty of Refuse", category: "Music Video", status: "ready" },
  { id: "v015", filename: "Echoes of Yesterday (Remastered).mp4", type: "video", size: "5.23 MB", duration: "3:29", createdAt: "2026-01-17", path: "/disco/mp3/Echoes of Yesterday", category: "Music Video", status: "ready" },
]

// Audio Assets from AVATARARTS scan
export const audioAssets: Asset[] = [
  { id: "a001", filename: "Building_a_Multimillion_Dollar_AI_Empire_Blueprint.m4a", type: "audio", size: "61.28 MB", duration: "59:05", createdAt: "2026-01-14", path: "/AI_TOOLS/Ai-Empire", category: "Podcast", status: "ready" },
  { id: "a002", filename: "Unifying_Authority_and_Hardening_AI_Systems.m4a", type: "audio", size: "Unknown", duration: "Unknown", createdAt: "2026-01-14", path: "/AI_TOOLS/Ai-Empire", category: "Podcast", status: "ready" },
  { id: "a003", filename: "heavenlyhands-jingle44.mp3", type: "audio", size: "1002.63 KB", duration: "0:45", createdAt: "2026-01-14", path: "/heavenlyHands/assets/audio/jingles", category: "Jingle", status: "ready" },
  { id: "a004", filename: "heavenlyhands-jingle52.mp3", type: "audio", size: "1.15 MB", duration: "0:54", createdAt: "2026-01-14", path: "/heavenlyHands/assets/audio/jingles", category: "Jingle", status: "ready" },
  { id: "a005", filename: "heavenlyhands-jingle151.mp3", type: "audio", size: "2.45 MB", duration: "1:51", createdAt: "2026-01-14", path: "/heavenlyHands/assets/audio/jingles", category: "Jingle", status: "ready" },
  { id: "a006", filename: "podcast_f1bc29aa.mp3", type: "audio", size: "22.33 MB", duration: "19:30", createdAt: "2026-01-17", path: "/podcastfy-main/usage/data/audio", category: "Podcast", status: "ready" },
  { id: "a007", filename: "podcast_136cbe47.mp3", type: "audio", size: "34.88 MB", duration: "30:28", createdAt: "2026-01-17", path: "/podcastfy-main/usage/data/audio", category: "Podcast", status: "ready" },
  { id: "a008", filename: "Tharsis_AI.mp3", type: "audio", size: "1.79 MB", duration: "3:54", createdAt: "2026-01-17", path: "/podcastfy-main/data/audio", category: "Podcast", status: "ready" },
  { id: "a009", filename: "abstract_art.mp3", type: "audio", size: "1.10 MB", duration: "2:23", createdAt: "2026-01-17", path: "/podcastfy-main/data/audio", category: "Podcast", status: "ready" },
  { id: "a010", filename: "final_output.mp3", type: "audio", size: "527.57 KB", duration: "2:15", createdAt: "2026-01-17", path: "/AI-podcast-generator-main", category: "Podcast", status: "ready" },
  { id: "a011", filename: "joyful.mp3", type: "audio", size: "4.42 MB", duration: "2:24", createdAt: "2026-01-17", path: "/Comicfy.ai-main/client/src/assets/songs", category: "Music", status: "ready" },
  { id: "a012", filename: "sad.mp3", type: "audio", size: "7.71 MB", duration: "4:12", createdAt: "2026-01-17", path: "/Comicfy.ai-main/client/src/assets/songs", category: "Music", status: "ready" },
]

// Document Assets from AVATARARTS scan
export const documentAssets: Asset[] = [
  { id: "d001", filename: "STEVEN_CHAPLINSKI_BRAND_STRATEGY.md", type: "document", size: "10.71 KB", createdAt: "2026-01-16", path: "/AVATARARTS", category: "Strategy", status: "ready" },
  { id: "d002", filename: "AVATARARTS_2026_STRATEGIC_KNOWLEDGE_BASE_ANALYSIS.md", type: "document", size: "29.67 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Strategy", status: "ready" },
  { id: "d003", filename: "Strategic Analysis of Top Leads.md", type: "document", size: "196.09 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Market Research", status: "ready" },
  { id: "d004", filename: "MASTER_EXECUTION_ALL_PATHS.md", type: "document", size: "39.02 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Execution", status: "ready" },
  { id: "d005", filename: "AEO_SEO_Content_Optimization.md", type: "document", size: "94.61 KB", createdAt: "2026-01-15", path: "/AVATARARTS", category: "SEO", status: "ready" },
  { id: "d006", filename: "upWork-Ai.md", type: "document", size: "63.54 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Freelance", status: "ready" },
  { id: "d007", filename: "cursor_ai_script_improvements.md", type: "document", size: "465.51 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Development", status: "ready" },
  { id: "d008", filename: "portfolio_generator.py", type: "document", size: "30.28 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Tools", status: "ready" },
  { id: "d009", filename: "TOP_1_5_RANKING_STRATEGY.md", type: "document", size: "11.42 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "SEO", status: "ready" },
  { id: "d010", filename: "EMPIRE_UPWORK_LAUNCHER.md", type: "document", size: "15.26 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Freelance", status: "ready" },
  { id: "d011", filename: "PRACTICAL_AIDER_HARBOR_IMPLEMENTATION.md", type: "document", size: "25.26 KB", createdAt: "2026-01-17", path: "/AVATARARTS", category: "Development", status: "ready" },
  { id: "d012", filename: "Dual_Monetization_Strategy.md", type: "document", size: "16.96 KB", createdAt: "2026-01-16", path: "/AVATARARTS", category: "Strategy", status: "ready" },
  { id: "d013", filename: "2025_REDBUBBLE_DESIGN_STRATEGY.md", type: "document", size: "38.52 KB", createdAt: "2026-01-16", path: "/REDBUBBLE_DESIGN_EMPIRE_2025", category: "E-commerce", status: "ready" },
  { id: "d014", filename: "IMAGE_PROMPTS_DALL-E_MIDJOURNEY.md", type: "document", size: "29.40 KB", createdAt: "2026-01-16", path: "/REDBUBBLE_DESIGN_EMPIRE_2025", category: "AI Prompts", status: "ready" },
  { id: "d015", filename: "avatararts_automation_suite.py", type: "document", size: "40.77 KB", createdAt: "2026-01-15", path: "/01_TOOLS/scripts", category: "Tools", status: "ready" },
]

// All assets combined
export const allAssets: Asset[] = [...videoAssets, ...audioAssets, ...documentAssets]

// Calculate stats
export function calculateStats(assets: Asset[]): AssetStats {
  const byType: Record<string, number> = {}
  const byCategory: Record<string, number> = {}
  
  assets.forEach(asset => {
    byType[asset.type] = (byType[asset.type] || 0) + 1
    byCategory[asset.category] = (byCategory[asset.category] || 0) + 1
  })
  
  return {
    totalAssets: assets.length,
    totalSize: "1.2 GB", // Approximate from CSV data
    byType,
    byCategory
  }
}

// XEO Optimization Matrix
export const xeoMatrix = {
  AEO: { name: "Answer Engine Optimization", focus: "Perplexity, SearchGPT, Claude", tactics: "Entity-based authority; being the cited source for answers" },
  GEO: { name: "Generative Engine Optimization", focus: "LLM Training Weights / RAG", tactics: "Brand sentiment management; hallucination patching" },
  DEO: { name: "Device Engine Optimization", focus: "Siri, Google Circle to Search", tactics: "Multi-modal optimization (metadata for video/visual search)" },
  REO: { name: "Recommendation Engine Optimization", focus: "TikTok, YouTube, Reels", tactics: "High velocity & retention content; dark social optimization" },
  EEO: { name: "Experience Engine Optimization", focus: "Core Web Vitals (INP)", tactics: "Reducing frustration signals; immediate experience wins" },
  LEO: { name: "Legal & Ethical Optimization", focus: "C2PA, Content Authenticity", tactics: "Human-in-the-loop metadata to avoid AI-spam penalties" },
  PEO: { name: "Privacy Engine Optimization", focus: "1st Party Data", tactics: "Login-based lead magnets (sovereign data)" },
}

// Empire Structure
export const empireStructure = {
  cashFlow: {
    name: "Active Revenue",
    items: ["Upwork Automation System", "CodeCanyon Top 20 Candidates"],
    status: "active",
    color: "#00ff00"
  },
  passiveIncome: {
    name: "Passive Income",
    items: ["Etsy POD Factory", "Music Licensing Assets", "Video Marketing Assets"],
    status: "active",
    color: "#ff0099"
  },
  intellectualProperty: {
    name: "Intellectual Property",
    items: ["DNA Cold Case AI Source", "NotebookLM Books & Scripts", "Course Video Assets"],
    status: "vault",
    color: "#ffcc00"
  },
  softwareProducts: {
    name: "Software Products",
    items: ["Retention Suite SaaS", "Python Script Arsenal"],
    status: "development",
    color: "#00d2ff"
  }
}

// Platform Strategy
export const platformStrategy = [
  { platform: "Contra", focus: "Visual-first, commission-free", best_for: "DEO/AEO visual services, AI UGC", rate: "$50-100/hr" },
  { platform: "Braintrust", focus: "High-end enterprise talent", best_for: "GEO, LLM infrastructure, RAG patching", rate: "$150+/hr" },
  { platform: "Toptal", focus: "Vetted talent network", best_for: "Complex automation (n8n/ComfyUI)", rate: "$100-200/hr" },
  { platform: "Upwork", focus: "Volume & visibility", best_for: "Initial cash flow, loss leaders", rate: "$30-75/hr" },
  { platform: "Fiverr", focus: "Productized services", best_for: "Quick turnaround gigs", rate: "$25-50/hr" },
]

// Keyword Strategy
export const keywordStrategy = {
  tier1: [
    "AI Workflow Automation",
    "Character Consistency System",
    "Nano Banana Pro Automation",
    "n8n Video Pipeline",
    "Generative Ad Operations"
  ],
  tier2: [
    "Higgsfield SoulID Setup",
    "AI UGC Factory",
    "Automated Content Engine",
    "Multimodal RAG Optimization",
    "Cinematic AI Production"
  ],
  tier3: [
    "AVATARARTS Automation",
    "QuantumForgeLabs Consulting",
    "AI Alchemy Workflow",
    "TrashCat Asset Generation"
  ]
}
