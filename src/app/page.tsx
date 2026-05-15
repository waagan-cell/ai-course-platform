# Replace `src/app/page.tsx` with this interactive version

```tsx
'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-5xl font-bold tracking-tight">
              AI Transformation Platform
            </h1>
            <p className="text-zinc-400 mt-2 text-lg">
              Build real AI leverage and modern product skills.
            </p>
          </div>

          <Card className="bg-zinc-900 border-zinc-800 w-64">
            <CardContent className="p-6 space-y-3">
              <div className="text-sm text-zinc-400">Current XP</div>
              <div className="text-4xl font-bold">{xp}</div>
              <Progress value={(xp % 100)} />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="bg-zinc-900 border border-zinc-800">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="prompts">Prompts</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {modules.map((module) => (
                <Card
                  key={module.title}
                  className="bg-zinc-900 border-zinc-800 hover:border-zinc-600 transition cursor-pointer"
                  onClick={() => setSelectedModule(module)}
                >
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h2 className="text-xl font-semibold">
                        {module.title}
                      </h2>
                      <p className="text-zinc-400 mt-2 text-sm">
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
                  <h2 className="text-3xl font-bold">
                    {selectedModule.title}
                  </h2>
                  <p className="text-zinc-400 mt-3 max-w-2xl">
                    {selectedModule.description}
                  </p>
                </div>

                <div className="flex gap-4">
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
              <CardContent className="p-8 space-y-6">
                <h2 className="text-3xl font-bold">90-Day AI Roadmap</h2>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                    Phase 1 — AI Fundamentals
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                    Phase 2 — Workflow Automation
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                    Phase 3 — Product Building
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prompts">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-8 space-y-6">
                <h2 className="text-3xl font-bold">AI Prompt Library</h2>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-sm">
                    Create a 30-day AI learning plan optimized for execution.
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-sm">
                    Turn this idea into a SaaS roadmap with monetization.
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
```

# Then do this

## 1. Open:

```bash
src/app/page.tsx
```

## 2. Delete everything

## 3. Paste this code

## 4. Save with:

```bash
CTRL + S
```

## 5. Push live

```bash
git add .
git commit -m "Added interactive dashboard"
git push
```

Vercel will automatically redeploy the updated interactive version.
