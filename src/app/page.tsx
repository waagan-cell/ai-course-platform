'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

const modules = [
  {
    title: 'AI Foundations',
    description: 'Learn core AI concepts, prompting, and workflows.',
    progress: 72,
  },
  {
    title: 'Automation Systems',
    description: 'Build AI-assisted workflows and automations.',
    progress: 41,
  },
  {
    title: 'AI Product Building',
    description: 'Create modern AI products and dashboards.',
    progress: 18,
  },
]

export default function HomePage() {
  const [selectedModule, setSelectedModule] = useState(modules[0])
  const [xp, setXp] = useState(240)

  const completeLesson = () => {
    setXp((prev) => prev + 25)
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-5xl font-bold tracking-tight">
              AI Transformation Platform
            </h1>

            <p className="text-zinc-400 mt-3 text-lg">
              Build real AI leverage and modern product skills.
            </p>
          </div>

          <Card className="bg-zinc-900 border-zinc-800 w-full md:w-72">
            <CardContent className="p-6 space-y-4">
              <div className="text-sm text-zinc-400">
                Current XP
              </div>

              <div className="text-5xl font-bold">
                {xp}
              </div>

              <Progress value={xp % 100} />
            </CardContent>
          </Card>
        </div>

        <Tabs
          defaultValue="dashboard"
          className="space-y-6"
        >
          <TabsList className="bg-zinc-900 border border-zinc-800">
            <TabsTrigger value="dashboard">
              Dashboard
            </TabsTrigger>

            <TabsTrigger value="roadmap">
              Roadmap
            </TabsTrigger>

            <TabsTrigger value="prompts">
              Prompts
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="dashboard"
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {modules.map((module) => (
                <Card
                  key={module.title}
                  onClick={() => setSelectedModule(module)}
                  className={`cursor-pointer transition-all hover:border-zinc-500 bg-zinc-900 border-zinc-800 ${
                    selectedModule.title === module.title
                      ? 'ring-2 ring-white'
                      : ''
                  }`}
                >
                  <CardContent className="p-6 space-y-5">
                    <div>
                      <h2 className="text-2xl font-semibold">
                        {module.title}
                      </h2>

                      <p className="text-zinc-400 mt-3 text-sm leading-relaxed">
                        {module.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{module.progress}%</span>
                      </div>

                      <Progress value={module.progress} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-8 space-y-6">
                <div>
                  <div className="text-sm text-zinc-400 mb-2">
                    Selected Module
                  </div>

                  <h2 className="text-4xl font-bold">
                    {selectedModule.title}
                  </h2>

                  <p className="text-zinc-400 mt-4 max-w-3xl text-lg leading-relaxed">
                    {selectedModule.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button onClick={completeLesson}>
                    Complete Lesson (+25 XP)
                  </Button>

                  <Button variant="secondary">
                    Continue Learning
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roadmap">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-8 space-y-8">
                <h2 className="text-4xl font-bold">
                  90-Day AI Roadmap
                </h2>

                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800">
                    <div className="font-semibold text-xl">
                      Phase 1 — AI Fundamentals
                    </div>

                    <div className="text-zinc-400 mt-2">
                      Prompting, LLM workflows, AI tooling,
                      productivity systems.
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800">
                    <div className="font-semibold text-xl">
                      Phase 2 — Workflow Automation
                    </div>

                    <div className="text-zinc-400 mt-2">
                      Automations, integrations, operational
                      leverage and AI systems.
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800">
                    <div className="font-semibold text-xl">
                      Phase 3 — Product Building
                    </div>

                    <div className="text-zinc-400 mt-2">
                      Build modern AI products, dashboards and
                      monetizable tools.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prompts">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-8 space-y-8">
                <h2 className="text-4xl font-bold">
                  AI Prompt Library
                </h2>

                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-sm">
                    Create a 30-day AI learning plan optimized
                    for execution and business leverage.
                  </div>

                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-sm">
                    Turn this idea into a SaaS roadmap with
                    monetization strategy and MVP scope.
                  </div>

                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-sm">
                    Analyze my workflow and identify the top 5
                    opportunities for AI automation.
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}