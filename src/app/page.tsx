'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const modules = [
  {
    title: 'AI Foundations',
    progress: 72,
  },
  {
    title: 'Automation Systems',
    progress: 41,
  },
  {
    title: 'AI Product Building',
    progress: 18,
  },
]

export default function HomePage() {
  const [xp, setXp] = useState(240)

  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-zinc-200 text-zinc-900">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex w-72 min-h-screen border-r border-zinc-200 bg-white/70 backdrop-blur-xl p-8 flex-col justify-between">
          <div className="space-y-10">
            <div>
              <div className="text-2xl font-semibold tracking-tight">
                AI Academy
              </div>

              <div className="text-sm text-zinc-500 mt-2">
                Premium AI learning platform
              </div>
            </div>

            <nav className="space-y-3">
              <div className="px-4 py-3 rounded-2xl bg-zinc-900 text-white font-medium">
                Dashboard
              </div>

              <div className="px-4 py-3 rounded-2xl hover:bg-zinc-100 transition cursor-pointer">
                Roadmap
              </div>

              <div className="px-4 py-3 rounded-2xl hover:bg-zinc-100 transition cursor-pointer">
                Prompt Library
              </div>

              <div className="px-4 py-3 rounded-2xl hover:bg-zinc-100 transition cursor-pointer">
                AI Tools
              </div>
            </nav>
          </div>

          <Card className="border-0 shadow-xl shadow-black/5 rounded-3xl bg-white/80 backdrop-blur-xl">
            <CardContent className="p-6 space-y-4">
              <div className="text-sm text-zinc-500">
                Current XP
              </div>

              <div className="text-5xl font-semibold tracking-tight">
                {xp}
              </div>

              <Progress value={xp % 100} />
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="max-w-6xl mx-auto px-6 py-10 md:px-10 md:py-14">
            {/* Hero */}
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-white/70 border border-zinc-200 px-4 py-2 text-sm backdrop-blur-xl shadow-sm">
                AI Product Builder Track
              </div>

              <div className="space-y-4">
                <h1 className="text-6xl md:text-7xl font-semibold tracking-tight leading-none max-w-4xl">
                  Learn AI like a modern product creator.
                </h1>

                <p className="text-xl text-zinc-500 max-w-2xl leading-relaxed">
                  Build leverage through automation, AI systems,
                  workflows and modern digital products.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  className="rounded-2xl px-6 py-6 text-base"
                  onClick={() => setXp((prev) => prev + 25)}
                >
                  Complete Lesson
                </Button>

                <Button
                  variant="secondary"
                  className="rounded-2xl px-6 py-6 text-base"
                >
                  Continue Learning
                </Button>
              </div>
            </div>

            {/* Modules */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              {modules.map((module) => (
                <Card
                  key={module.title}
                  className="group border-0 rounded-3xl bg-white/70 backdrop-blur-xl shadow-xl shadow-black/5 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                >
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-3">
                      <div className="text-2xl font-semibold tracking-tight">
                        {module.title}
                      </div>

                      <div className="text-zinc-500 leading-relaxed">
                        Structured AI learning modules focused on
                        execution and real-world leverage.
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm text-zinc-500">
                        <span>Progress</span>
                        <span>{module.progress}%</span>
                      </div>

                      <Progress value={module.progress} />
                    </div>

                    <Button
                      variant="secondary"
                      className="w-full rounded-2xl"
                    >
                      Open Module
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
              <Card className="border-0 rounded-3xl bg-white/70 backdrop-blur-xl shadow-xl shadow-black/5">
                <CardContent className="p-8 space-y-5">
                  <div className="text-3xl font-semibold tracking-tight">
                    90-Day Roadmap
                  </div>

                  <div className="space-y-4 text-zinc-600">
                    <div>
                      Phase 1 — AI Fundamentals
                    </div>

                    <div>
                      Phase 2 — Automation Systems
                    </div>

                    <div>
                      Phase 3 — AI Product Building
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 rounded-3xl bg-white/70 backdrop-blur-xl shadow-xl shadow-black/5">
                <CardContent className="p-8 space-y-5">
                  <div className="text-3xl font-semibold tracking-tight">
                    Prompt Library
                  </div>

                  <div className="space-y-4 text-sm text-zinc-600">
                    <div className="rounded-2xl bg-zinc-100 p-4">
                      Create a monetizable AI SaaS roadmap.
                    </div>

                    <div className="rounded-2xl bg-zinc-100 p-4">
                      Analyze my workflow and automate repetitive
                      tasks using AI.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}