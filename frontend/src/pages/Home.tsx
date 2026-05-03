import { Link } from 'react-router-dom';
import { MapPin, Sparkles, Globe, Shield, Users, ArrowRight, Plane, Calendar, Bot, Layers3, Wand2, Route, ChartColumn, ShieldCheck, Sparkles as SparkleIcon } from 'lucide-react';

export default function Home() {
  const features = [
    { icon: <SparkleIcon size={24} />, title: 'AI-Powered Itineraries', desc: 'Generate polished day-by-day travel plans tailored to your style, budget, and timing.' },
    { icon: <Route size={24} />, title: 'Interactive Route Planning', desc: 'Map destinations, visualise stops, and keep your journey structured from start to finish.' },
    { icon: <Bot size={24} />, title: 'Smart Travel Assistant', desc: 'Ask anything mid-trip and get context-aware advice without leaving the dashboard.' },
    { icon: <ChartColumn size={24} />, title: 'Budget Insights', desc: 'Track spending, allocations, and trip cost at a glance with clean visual summaries.' },
    { icon: <Users size={24} />, title: 'Shared Planning', desc: 'Coordinate with friends in one place and keep everyone aligned while trip details evolve.' },
    { icon: <ShieldCheck size={24} />, title: 'Weather-Smart Planning', desc: 'Use live weather data to reduce friction and make better travel decisions on the go.' },
  ];

  const highlights = [
    { value: '01', label: 'Trip setup in minutes' },
    { value: '02', label: 'AI drafts the itinerary' },
    { value: '03', label: 'Collaborate and refine' },
  ];

  const stats = [
    { value: '50+', label: 'Destinations' },
    { value: 'AI', label: 'Assisted planning' },
    { value: 'Live', label: 'Collaboration' },
  ];

  return (
    <div className="app-shell">
      <div className="ambient-orb" style={{ top: -100, left: -40, width: 360, height: 360, background: 'rgba(109, 94, 252, 0.24)' }} />
      <div className="ambient-orb" style={{ top: 120, right: -60, width: 420, height: 420, background: 'rgba(35, 198, 200, 0.18)' }} />
      <div className="ambient-orb" style={{ bottom: 180, left: '50%', width: 320, height: 320, background: 'rgba(25, 195, 125, 0.12)' }} />

      <nav className="sticky top-4 z-50 px-4 pt-4">
        <div className="max-w-7xl mx-auto glass-card px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Plane size={20} className="text-white" />
            </div>
            <div>
              <div className="text-lg font-display font-bold leading-none">SmartTrip AI</div>
              <div className="text-xs text-slate-400 mt-1">Travel planning, reimagined</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn btn-ghost">Sign In</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      <main className="pt-8 md:pt-10">
        <section className="px-4 md:px-6 pb-16">
          <div className="max-w-7xl mx-auto hero-card px-6 md:px-10 lg:px-14 py-12 md:py-16 min-h-[680px] flex items-center">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 xl:gap-14 items-center relative z-10 w-full">
              <div className="space-y-8 lg:pr-6">
                <div className="section-label w-fit animate-fade-in">
                  <Wand2 size={14} /> Powered by Google Gemini AI
                </div>

                <div className="space-y-4 animate-slide-up">
                  <h1 className="section-heading max-w-3xl">
                    Plan beautiful trips with an AI co-pilot that actually feels premium.
                  </h1>
                  <p className="text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed">
                    SmartTrip AI turns vague travel ideas into structured itineraries, budget-aware plans,
                    and real-time trip management in one elegant workspace.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-100">
                  <Link to="/register" className="btn btn-primary btn-lg group">
                    Start Planning Free
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link to="/login" className="btn btn-secondary btn-lg">
                    View Dashboard
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up delay-200">
                  {stats.map((stat) => (
                    <div key={stat.label} className="metric-card">
                      <div className="text-2xl md:text-3xl font-display font-bold text-gradient">{stat.value}</div>
                      <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 animate-slide-up delay-300">
                <div className="glass-card p-6 md:p-7">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <div className="text-sm text-slate-400">Trip overview</div>
                      <div className="text-xl font-display font-bold mt-1">A cleaner travel command center</div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
                      <Layers3 size={22} className="text-white" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: 'Destination', value: 'Paris, France' },
                      { label: 'Style', value: 'Balanced + cultural' },
                      { label: 'Budget', value: '$2,800' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white/4 border border-white/5 px-4 py-3">
                        <span className="text-sm text-slate-400">{item.label}</span>
                        <span className="text-sm font-semibold text-slate-100">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-cyan-500/10 to-transparent border border-white/5 p-5">
                    <div className="flex items-center gap-3 text-slate-200 mb-3">
                      <Sparkles size={16} className="text-cyan-300" />
                      AI snapshot
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Generate a polished itinerary, collaborate with your group, track the budget,
                      and keep every trip detail in one place.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  {highlights.map((item) => (
                    <div key={item.label} className="feature-card">
                      <div className="text-3xl font-display font-bold text-gradient mb-2">{item.value}</div>
                      <div className="text-sm text-slate-300">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 md:px-6 py-10 md:py-16">
          <div className="max-w-7xl mx-auto section-card">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="section-label w-fit mb-4"><Globe size={14} /> Product highlights</div>
                <h2 className="section-heading">Everything you need to plan smarter, faster, and with more confidence.</h2>
                <p className="text-slate-300 mt-4 leading-relaxed">
                  The interface is now designed like a modern travel studio: cleaner hierarchy, richer spacing,
                  and more deliberate surfaces so the product feels premium.
                </p>
              </div>
              <div className="max-w-md text-sm text-slate-400">
                Designed for fast scanning, clean actions, and a more polished first impression across desktop and mobile.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {features.map((feature, i) => (
                <div key={i} className="feature-card animate-slide-up" style={{ animationDelay: `${i * 0.06}s`, opacity: 0, animationFillMode: 'forwards' }}>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-cyan-500/20 flex items-center justify-center text-cyan-200 mb-4 border border-white/5">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-display font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 md:px-6 py-10 md:py-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
            <div className="section-card">
              <div className="section-label w-fit mb-4"><Route size={14} /> Workflow</div>
              <h2 className="section-heading">A simple flow that keeps the whole trip under control.</h2>
              <p className="text-slate-300 mt-4 leading-relaxed">
                No clutter. No noisy interfaces. Just a guided sequence from trip creation to AI planning and live management.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { step: '01', title: 'Create your trip', desc: 'Set destination, dates, budget, and style in a polished form.' },
                { step: '02', title: 'Generate with AI', desc: 'Let Gemini draft a cleaner itinerary and recommendation set.' },
                { step: '03', title: 'Collaborate clearly', desc: 'Invite companions and keep planning visible for everyone.' },
                { step: '04', title: 'Track everything', desc: 'Budget, weather, activities, and chat in one live workspace.' },
              ].map((item) => (
                <div key={item.step} className="feature-card flex items-start gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-xl font-display font-bold text-cyan-200">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 md:px-6 py-10 md:py-16">
          <div className="max-w-5xl mx-auto glass-card p-8 md:p-12 text-center">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/20">
              <MapPin size={28} className="text-white" />
            </div>
            <h2 className="section-heading max-w-2xl mx-auto">Ready to turn trip planning into something actually enjoyable?</h2>
            <p className="text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed">
              Start with a free account and use SmartTrip AI as your planning workspace, assistant, and travel control room.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="btn btn-primary btn-lg">
                Create Free Account <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-secondary btn-lg">
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-4 md:px-6 pb-8 pt-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Plane size={18} className="text-cyan-300" />
            <span className="font-semibold text-slate-200">SmartTrip AI</span>
          </div>
          <p>PAF-IAST Department of Software Engineering</p>
          <div className="flex gap-4">
            <span>Spring 2025</span>
            <span>BS SE 6th Semester</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
