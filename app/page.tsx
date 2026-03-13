"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Crown,
  Layers,
  Server,
  Monitor,
  Bug,
  Cloud,
  Palette,
  Shield,
  ArrowRight,
  Zap,
} from "lucide-react";

const agents = [
  { name: "Orion", role: "Product Owner", icon: Crown, color: "text-accent-cyan" },
  { name: "Atlas", role: "Architect", icon: Layers, color: "text-accent-purple" },
  { name: "Forge", role: "Backend", icon: Server, color: "text-accent-green" },
  { name: "Pixel", role: "Frontend", icon: Monitor, color: "text-accent-blue" },
  { name: "Sentinel", role: "QA / Tester", icon: Bug, color: "text-accent-yellow" },
  { name: "Nimbus", role: "DevOps", icon: Cloud, color: "text-accent-orange" },
  { name: "Muse", role: "Designer", icon: Palette, color: "text-accent-pink" },
  { name: "Aegis", role: "Security", icon: Shield, color: "text-accent-red" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)]" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
            <Zap className="w-5 h-5 text-accent-cyan" />
          </div>
          <span className="text-xl font-bold tracking-tight">JARVIS</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/login"
            className="px-4 py-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 text-sm bg-accent-cyan text-background font-medium rounded-lg hover:bg-accent-cyan/90 transition-colors"
          >
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex flex-col items-center justify-center px-8 pt-20 pb-32 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-border text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            Multi-Agent AI Development Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Build Software with
            <br />
            <span className="bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink bg-clip-text text-transparent">
              AI Agent Teams
            </span>
          </h1>

          <p className="text-lg text-muted max-w-2xl mx-auto mb-10">
            JARVIS orchestrates a team of specialized AI agents — from architecture to deployment —
            turning your requirements into production-ready code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="group flex items-center gap-2 px-6 py-3 bg-accent-cyan text-background font-semibold rounded-lg hover:bg-accent-cyan/90 transition-all"
            >
              Start Building
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-surface transition-colors"
            >
              Log in to Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Agent Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-24 w-full"
        >
          <p className="text-sm text-muted mb-8 uppercase tracking-widest">
            Your AI Development Team
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {agents.map((agent, i) => (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                className="glass rounded-xl p-4 flex flex-col items-center gap-3 hover:border-border/80 transition-colors"
              >
                <agent.icon className={`w-8 h-8 ${agent.color}`} />
                <div className="text-center">
                  <p className="font-semibold text-sm">{agent.name}</p>
                  <p className="text-xs text-muted">{agent.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Terminal preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 w-full glass rounded-xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <div className="w-3 h-3 rounded-full bg-accent-red/60" />
            <div className="w-3 h-3 rounded-full bg-accent-yellow/60" />
            <div className="w-3 h-3 rounded-full bg-accent-green/60" />
            <span className="text-xs text-muted ml-2 font-mono">jarvis-terminal</span>
          </div>
          <div className="p-6 font-mono text-sm text-left space-y-2">
            <p><span className="text-accent-cyan">$</span> jarvis init --project &quot;e-commerce-platform&quot;</p>
            <p className="text-accent-green">✓ Orion decomposed requirements into 4 epics, 9 tasks</p>
            <p className="text-accent-purple">✓ Atlas designed microservices architecture</p>
            <p className="text-accent-green">✓ Forge scaffolded database schema (6 models)</p>
            <p className="text-accent-pink">✓ Muse generated wireframes for 5 screens</p>
            <p className="text-accent-yellow">⧖ Sentinel preparing test plans...</p>
            <p className="text-muted cursor-blink"> </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
