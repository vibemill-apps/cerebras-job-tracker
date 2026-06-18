// app/page.tsx
"use client";

import React, { useState } from "react";
import { jobs, projects, gpuHistory } from "../lib/data";

const accent = "emerald";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"current" | "historical" | "forecast">("current");
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<"gpu" | "duration" | "job">("gpu");
  const [sortAsc, setSortAsc] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredJobs = jobs
    .filter((j) => projectFilter === "All" || j.project === projectFilter)
    .filter((j) => {
      if (activeTab === "current") return j.status === "running" || j.status === "queued";
      if (activeTab === "historical") return j.status === "completed" || j.status === "failed";
      return true;
    });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    const dir = sortAsc ? 1 : -1;
    if (sortKey === "gpu") return dir * (a.gpuMemMax - b.gpuMemMax);
    if (sortKey === "duration") return dir * (a.durationSec - b.durationSec);
    return dir * a.jobName.localeCompare(b.jobName);
  });

  const totalGpu = jobs.reduce((s, j) => s + j.gpuMemMax, 0);
  const totalDuration = jobs.reduce((s, j) => s + j.durationSec, 0);
  const runningCount = jobs.filter((j) => j.status === "running").length;
  const avgGpu = (totalGpu / jobs.length).toFixed(0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-6 font-mono">
      {/* Header */}
      <header className="flex items-center justify-between mb-6 border-b border-slate-700 pb-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-emerald-300">
            ⚡ Cerebras Tracker
          </h1>
          <span
            className={classNames(
              "inline-block w-2 h-2 rounded-full",
              runningCount > 0 ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
            )}
          />
          <span className="text-xs text-slate-400">
            {runningCount} active
          </span>
        </div>
        <span className="text-xs text-slate-500">
          last updated {new Date().toLocaleTimeString()}
        </span>
      </header>

      {/* Tab + Filter row */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(["current", "historical", "forecast"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={classNames(
              "px-3 py-1 text-sm rounded border",
              activeTab === tab
                ? "bg-emerald-800/40 border-emerald-500 text-emerald-200"
                : "border-slate-600 text-slate-400 hover:border-slate-400"
            )}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
        <select
          value={projectFilter}
          onChange={(e) => setProjectFilter(e.target.value)}
          className="ml-auto bg-slate-800 border border-slate-600 text-slate-200 text-sm px-2 py-1 rounded"
        >
          <option>All</option>
          {projects.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Jobs", value: jobs.length, color: "text-emerald-300" },
          { label: "Running Now", value: runningCount, color: "text-amber-300" },
          { label: "Avg GPU (MB)", value: avgGpu, color: "text-indigo-300" },
          { label: "Total Hours", value: (totalDuration / 3600).toFixed(1), color: "text-rose-300" },
        ].map((card) => (
          <div
            key={card.label}
            onMouseEnter={() => setHoveredCard(card.label)}
            onMouseLeave={() => setHoveredCard(null)}
            className="bg-slate-800/60 border border-slate-700 rounded p-4 relative"
          >
            <div className="text-xs text-slate-500 mb-1">{card.label}</div>
            <div className={`text-3xl font-bold ${card.color}`}>{card.value}</div>
            {hoveredCard === card.label && (
              <div className="absolute -top-2 -right-2 bg-slate-700 text-xs px-2 py-1 rounded shadow">
                {activeTab} view
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sortable table */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-sm">
          <span className="text-slate-400">Sort by:</span>
          {["gpu", "duration", "job"].map((k) => (
            <button
              key={k}
              onClick={() => {
                if (sortKey === k) setSortAsc(!sortAsc);
                else {
                  setSortKey(k as any);
                  setSortAsc(false);
                }
              }}
              className={classNames(
                "px-2 py-0.5 rounded",
                sortKey === k ? "bg-emerald-700/40 text-emerald-200" : "text-slate-400"
              )}
            >
              {k} {sortKey === k ? (sortAsc ? "▲" : "▼") : ""}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-600 text-slate-400">
                <th className="text-left p-2">Job</th>
                <th className="text-left p-2">Project</th>
                <th className="text-left p-2">Status</th>
                <th className="text-right p-2">GPU (MB)</th>
                <th className="text-right p-2">Duration (s)</th>
              </tr>
            </thead>
            <tbody>
              {sortedJobs.slice(0, 10).map((j) => (
                <tr
                  key={j.jobName}
                  className="border-b border-slate-700/50 hover:bg-slate-700/20"
                >
                  <td className="p-2 text-emerald-200">{j.jobName}</td>
                  <td className="p-2">{j.project}</td>
                  <td className="p-2">
                    <span
                      className={classNames(
                        "px-1.5 py-0.5 rounded text-xs",
                        j.status === "running"
                          ? "bg-emerald-700/50 text-emerald-200"
                          : j.status === "completed"
                          ? "bg-blue-700/50 text-blue-200"
                          : "bg-rose-700/50 text-rose-200"
                      )}
                    >
                      {j.status}
                    </span>
                  </td>
                  <td className="p-2 text-right">{j.gpuMemMax}</td>
                  <td className="p-2 text-right">{j.durationSec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Timeline / GPU history */}
      <section className="border-t border-slate-700 pt-4">
        <h2 className="text-sm font-semibold text-slate-400 mb-2">
          GPU Allocation Timeline (last 10)
        </h2>
        <div className="space-y-2">
          {gpuHistory.slice(-10).map((h, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-xs"
            >
              <span className="text-slate-500 w-16">{h.time}</span>
              <div
                className="h-3 rounded bg-emerald-600/40"
                style={{ width: `${(h.mb / 48000) * 100}%`, maxWidth: "100%" }}
              />
              <span className="text-slate-300">{h.mb} MB</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
