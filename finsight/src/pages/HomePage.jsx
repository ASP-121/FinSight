import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Sparkles,
  PieChart,
  Bot,
  ShieldCheck,
  TrendingUp,
  Target,
  Bell,
  Wallet,
  CheckCircle2,
  BarChart3,
  Eye,
  Menu,
  X,
} from 'lucide-react'
import Logo from '../components/common/Logo'
import { useAuth } from '../context/AuthContext'

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Hybrid AI Categorization',
    description:
      'Automatically classifies expenses like Swiggy, Uber, or Bescom in milliseconds using rule matching and Spring AI + Groq fallback.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: Bot,
    title: 'Conversational AI Advisor',
    description:
      'Ask plain-English questions about your spending, budget headroom, and savings opportunities with context-aware answers.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: PieChart,
    title: 'Smart Monthly Budgets',
    description:
      'Set category spending limits and spot overspending early with visual progress bars and real-time threshold alerts.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: TrendingUp,
    title: 'Health Score & Forecasts',
    description:
      'Monitor your 0–100 Financial Health Score and preview next-month expense predictions grounded in your spending history.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Target,
    title: 'Milestone Savings Goals',
    description:
      'Plan for an emergency fund, new laptop, or vacation with progress tracking and contribution logs.',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: ShieldCheck,
    title: 'Private by Architecture',
    description:
      'No bank credentials required. Your ledger is isolated per account with JWT authentication and BCrypt-hashed security.',
    color: 'bg-slate-100 text-slate-700',
  },
]

const STEPS = [
  {
    step: '01',
    title: 'Create your free account',
    description:
      'Sign up in under a minute with your monthly income and savings target—no bank login or card needed.',
  },
  {
    step: '02',
    title: 'Log transactions effortlessly',
    description:
      'Enter a quick description and let FinSight’s AI suggest the right category with a confidence score.',
  },
  {
    step: '03',
    title: 'Act on clear AI insights',
    description:
      'Spot spending spikes, stay within category budgets, and ask the AI Assistant how to save more each month.',
  },
]

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleGetStarted = (e) => {
    e.preventDefault()
    if (isAuthenticated) {
      navigate('/dashboard')
      return
    }
    const trimmed = email.trim()
    navigate(trimmed ? `/signup?email=${encodeURIComponent(trimmed)}` : '/signup')
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="focus:outline-none">
              <Logo size="default" />
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-indigo-600 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">
                How it works
              </a>
              <a href="#security" className="hover:text-indigo-600 transition-colors">
                Privacy
              </a>
            </nav>
          </div>

          {/* Desktop Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-200"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-200"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                How it works
              </a>
              <a
                href="#security"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Privacy
              </a>
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="w-full text-center py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className="w-full text-center py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
                  >
                    Get started free
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-16 -translate-x-16 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Copy + CTA */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI-powered personal finance, no bank login required</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                  One clear picture of your{' '}
                  <span className="text-indigo-600">money</span>, every month.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Log expenses in seconds with automatic AI categorization, track category budgets in INR, and ask FinSight AI where your money actually went.
                </p>

                {/* Email Quick Start Form */}
                <form
                  onSubmit={handleGetStarted}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg pt-1"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address"
                    className="flex-1 px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/80 cursor-pointer shrink-0"
                  >
                    <span>{isAuthenticated ? 'Open Dashboard' : 'Start free'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Secondary Links & Trust Highlights */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 pt-1">
                  <a
                    href="#how-it-works"
                    className="font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                  >
                    See how it works
                  </a>
                  {!isAuthenticated && (
                    <span>
                      Already have an account?{' '}
                      <Link to="/login" className="font-semibold text-slate-900 hover:text-indigo-600 underline underline-offset-2">
                        Log in
                      </Link>
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Auto AI Categorization
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    INR (₹) Numbering
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Health Score & Forecasts
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Phone Preview Mockup */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[360px]">
                  {/* Soft glow behind phone */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-200/50 via-purple-100/40 to-emerald-100/50 rounded-[3rem] blur-2xl pointer-events-none" />

                  {/* Phone Frame */}
                  <div className="relative bg-slate-900 rounded-[2.6rem] p-3 shadow-2xl shadow-slate-900/20 border border-slate-800">
                    {/* Screen */}
                    <div className="bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-200/50">
                      {/* Top Status & App Bar */}
                      <div className="bg-white px-5 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center font-bold text-sm">
                            A
                          </div>
                          <div>
                            <p className="text-[10px] font-medium text-slate-400">Good morning</p>
                            <p className="text-sm font-bold text-slate-900 leading-tight">Aarya</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
                            <Eye className="w-4 h-4" />
                          </span>
                          <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
                            <Wallet className="w-4 h-4" />
                          </span>
                          <span className="relative w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
                            <Bell className="w-4 h-4" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
                          </span>
                        </div>
                      </div>

                      {/* Screen Body */}
                      <div className="p-4 space-y-3.5">
                        {/* Remaining / Savings Card */}
                        <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] font-semibold text-slate-500">
                              Monthly Savings
                            </span>
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                              +12.4% vs last mo
                            </span>
                          </div>
                          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
                            ₹8,600
                          </p>
                          <div className="mt-2.5 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600 rounded-full w-[71%]" />
                          </div>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                            <span>₹21,400 spent</span>
                            <span>₹30,000 income</span>
                          </div>
                        </div>

                        {/* AI Insight Card */}
                        <div className="bg-gradient-to-br from-indigo-50 to-purple-50/70 rounded-2xl p-4 border border-indigo-100 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700">
                              <Sparkles className="w-3.5 h-3.5" />
                              AI Insight
                            </span>
                            <span className="text-[10px] font-semibold text-slate-500">
                              Health Score: 78/100
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 leading-snug">
                            Your food spending is 23% higher than your 3-month average. Reducing delivery orders could save ₹1,200 next month.
                          </p>
                          <Link
                            to={isAuthenticated ? '/assistant' : '/signup'}
                            className="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-indigo-700 transition-colors"
                          >
                            <Bot className="w-3.5 h-3.5" />
                            <span>Ask FinSight AI</span>
                          </Link>
                        </div>

                        {/* Mini Budgets Card */}
                        <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">Budgets</span>
                            <span className="text-[11px] font-semibold text-indigo-600">
                              This month
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            <div>
                              <div className="flex justify-between text-[11px] mb-1">
                                <span className="font-semibold text-slate-700">Food</span>
                                <span className="text-slate-500">₹4,900 / ₹5,000</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-500 rounded-full w-[98%]" />
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] mb-1">
                                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                                  Shopping
                                  <span className="text-[9px] font-bold px-1.5 py-0.2 bg-rose-50 text-rose-600 rounded-full">
                                    Over
                                  </span>
                                </span>
                                <span className="text-rose-600 font-semibold">₹3,800 / ₹3,000</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-rose-500 rounded-full w-full" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Everything you need
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Built for clarity, powered by intelligent automation.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                FinSight combines clean financial tracking with practical AI features that save time and surface actionable insights.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.title}
                    className="p-6 rounded-2xl bg-[#fafbfc] border border-slate-200/80 hover:border-indigo-200 hover:shadow-md transition-all"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${feature.color} mb-4`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                How it works
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                From scattered expenses to financial clarity in minutes.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3"
                >
                  <span className="inline-block text-xs font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                    Step {item.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security & Final CTA */}
        <section id="security" className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Ready to take control?</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Start understanding your money today.
                </h2>
                <p className="text-sm text-indigo-100/90 leading-relaxed">
                  Your personal data stays protected with JWT authentication and BCrypt encryption, with zero third-party bank logins required.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/signup'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-indigo-900 text-sm font-bold hover:bg-indigo-50 transition-colors"
                >
                  <span>{isAuthenticated ? 'Go to Dashboard' : 'Create free account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {!isAuthenticated && (
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-indigo-700/60 border border-indigo-400/30 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
                  >
                    Log in
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="small" />
          <p className="text-xs text-slate-500">
            FinSight — Understand your money. Improve your future.
          </p>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <Link to="/login" className="hover:text-indigo-600">
              Log in
            </Link>
            <Link to="/signup" className="hover:text-indigo-600">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
