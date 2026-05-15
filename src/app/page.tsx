export default function PremiumAICourseRedesign() {
  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F5F7FF] font-sans">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141B34] to-[#0F1529] p-10 shadow-2xl mb-8">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#7C5CFF,transparent_40%)]" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center rounded-full border border-[#7C5CFF]/30 bg-[#7C5CFF]/10 px-3 py-1 text-xs tracking-[0.18em] uppercase text-[#B7A8FF] mb-6">
                90-Day AI Transformation Program
              </div>

              <h1 className="text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight mb-6">
                Become an AI
                <br />
                Transformation Advisor
              </h1>

              <p className="text-lg text-slate-300 leading-8 max-w-2xl mb-8">
                A structured 90-day journey from enterprise SaaS operator to
                AI-native advisor — combining technical fluency, systems design,
                governance, and executive communication.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="rounded-2xl bg-[#7C5CFF] hover:bg-[#8A6CFF] transition-all px-6 py-4 text-sm font-medium shadow-xl shadow-[#7C5CFF]/20">
                  Continue Learning
                </button>

                <button className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all px-6 py-4 text-sm text-slate-200">
                  View Roadmap
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ['24%', 'Completed'],
                ['12', 'Weeks'],
                ['3', 'Transformation Phases'],
                ['67', 'Tasks Finished'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
                >
                  <div className="text-4xl font-semibold mb-2">{value}</div>
                  <div className="text-sm text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CURRENT FOCUS */}
        <section className="grid lg:grid-cols-[1.4fr_.6fr] gap-6 mb-8">
          <div className="rounded-3xl border border-white/10 bg-[#11182D] p-8 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-slate-500 mb-2">
                  Current Focus
                </div>
                <h2 className="text-3xl font-semibold">
                  Week 3 — RAG & Enterprise Memory
                </h2>
              </div>

              <div className="rounded-2xl bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 px-4 py-3 text-sm text-[#CBBEFF]">
                Phase 1 / Foundations
              </div>
            </div>

            <div className="rounded-2xl bg-[#0C1224] border border-white/5 p-6 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-400">Weekly Progress</span>
                <span className="text-sm text-slate-300">68%</span>
              </div>

              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full w-[68%] rounded-full bg-[#7C5CFF]" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                ['Today’s Lesson', 'Vector Databases & Semantic Search'],
                ['Estimated Time', '90 minutes'],
                ['Outcome', 'Design enterprise knowledge systems'],
              ].map(([title, value]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/5 bg-white/[0.03] p-5"
                >
                  <div className="text-xs uppercase tracking-[0.12em] text-slate-500 mb-3">
                    {title}
                  </div>
                  <div className="text-base text-slate-100 leading-6">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#11182D] p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-slate-500 mb-2">
                Momentum
              </div>

              <h3 className="text-2xl font-semibold mb-6">
                You’re building real advisory leverage.
              </h3>

              <div className="space-y-4">
                {[
                  'Technical fluency developing rapidly',
                  'Enterprise strategy understanding increasing',
                  'Portfolio assets now forming competitive moat',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#7C5CFF] mt-2" />
                    <div>{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 p-5">
              <div className="text-sm text-[#CBBEFF] mb-2">
                Next Milestone
              </div>
              <div className="text-lg font-medium">
                Build your first enterprise RAG architecture
              </div>
            </div>
          </div>
        </section>

        {/* PHASES */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-slate-500 mb-2">
                Program Structure
              </div>
              <h2 className="text-3xl font-semibold">Transformation Roadmap</h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                phase: 'Phase 1',
                title: 'AI Foundations',
                desc: 'Fluency, systems thinking, enterprise AI understanding.',
              },
              {
                phase: 'Phase 2',
                title: 'Building Systems',
                desc: 'Automation, RAG, workflows, AI architecture.',
              },
              {
                phase: 'Phase 3',
                title: 'AI Advisory',
                desc: 'Governance, ROI, strategy, executive positioning.',
              },
            ].map((phase) => (
              <div
                key={phase.title}
                className="group rounded-3xl border border-white/10 bg-[#11182D] p-8 hover:border-[#7C5CFF]/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-sm text-[#B7A8FF] mb-4">{phase.phase}</div>

                <h3 className="text-2xl font-semibold mb-4 group-hover:text-[#D6CCFF] transition-colors">
                  {phase.title}
                </h3>

                <p className="text-slate-400 leading-7 text-sm">
                  {phase.desc}
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-sm text-slate-500">4 weeks</span>
                  <span className="text-sm text-[#B7A8FF]">
                    View phase →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WEEK MODULES */}
        <section>
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.18em] text-slate-500 mb-2">
              Weekly Modules
            </div>
            <h2 className="text-3xl font-semibold">Learning Journey</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                week: 'Week 1',
                title: 'What AI Really Is',
                lessons: 5,
                progress: '100%',
                active: false,
              },
              {
                week: 'Week 2',
                title: 'LLMs, Hallucinations & Economics',
                lessons: 5,
                progress: '92%',
                active: false,
              },
              {
                week: 'Week 3',
                title: 'RAG, Vector Databases & AI Memory',
                lessons: 5,
                progress: '68%',
                active: true,
              },
            ].map((week) => (
              <div
                key={week.title}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  week.active
                    ? 'border-[#7C5CFF]/30 bg-[#121A31] shadow-2xl shadow-[#7C5CFF]/5'
                    : 'border-white/10 bg-[#11182D]'
                }`}
              >
                <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div>
                    <div className="text-sm text-[#B7A8FF] mb-3">
                      {week.week}
                    </div>

                    <h3 className="text-2xl font-semibold mb-3">
                      {week.title}
                    </h3>

                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span>{week.lessons} lessons</span>
                      <span>•</span>
                      <span>{week.progress} complete</span>
                    </div>
                  </div>

                  <button className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all px-5 py-4 text-sm w-full lg:w-auto">
                    Continue Week
                  </button>
                </div>

                {week.active && (
                  <div className="border-t border-white/5 bg-[#0C1224] p-8">
                    <div className="space-y-4">
                      {[
                        {
                          day: 'Day 15',
                          title: 'RAG — Retrieval Augmented Generation',
                          status: 'Completed',
                        },
                        {
                          day: 'Day 16',
                          title: 'Vector Databases & Semantic Search',
                          status: 'In Progress',
                        },
                        {
                          day: 'Day 17',
                          title: 'Enterprise Knowledge Management',
                          status: 'Locked',
                        },
                      ].map((lesson) => (
                        <div
                          key={lesson.title}
                          className="group rounded-2xl border border-white/5 bg-white/[0.03] p-6 hover:bg-white/[0.05] transition-all cursor-pointer"
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div>
                              <div className="text-sm text-[#B7A8FF] mb-2">
                                {lesson.day}
                              </div>

                              <div className="text-xl font-medium mb-3 group-hover:text-[#E8E2FF] transition-colors">
                                {lesson.title}
                              </div>

                              <div className="text-sm text-slate-400 leading-6 max-w-2xl">
                                Understand how enterprise AI systems retrieve,
                                structure, and reason across large knowledge
                                bases using embeddings and semantic retrieval.
                              </div>
                            </div>

                            <div
                              className={`rounded-xl px-4 py-2 text-sm border ${
                                lesson.status === 'Completed'
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                                  : lesson.status === 'In Progress'
                                  ? 'bg-[#7C5CFF]/10 border-[#7C5CFF]/20 text-[#D6CCFF]'
                                  : 'bg-white/5 border-white/10 text-slate-400'
                              }`}
                            >
                              {lesson.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
