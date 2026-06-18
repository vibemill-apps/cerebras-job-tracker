// lib/data.ts

export interface Job {
  jobName: string;
  project: string;
  status: "running" | "queued" | "completed" | "failed";
  gpuMemMax: number; // MB
  durationSec: number;
}

export const projects = [
  "AlphaFold",
  "GPT-NeoX",
  "Diffusion",
  "ViT",
  "RLHF",
];

export const jobs: Job[] = [
  { jobName: "train-af-128", project: "AlphaFold", status: "running", gpuMemMax: 24000, durationSec: 7200 },
  { jobName: "neox-7b-ft", project: "GPT-NeoX", status: "completed", gpuMemMax: 32000, durationSec: 14400 },
  { jobName: "diff-xl-512", project: "Diffusion", status: "queued", gpuMemMax: 16000, durationSec: 3600 },
  { jobName: "vit-b16-im", project: "ViT", status: "completed", gpuMemMax: 8000, durationSec: 1800 },
  { jobName: "rlhf-ppo-1", project: "RLHF", status: "failed", gpuMemMax: 48000, durationSec: 28800 },
  { jobName: "af-2-256", project: "AlphaFold", status: "running", gpuMemMax: 28000, durationSec: 9600 },
  { jobName: "neox-13b", project: "GPT-NeoX", status: "completed", gpuMemMax: 40000, durationSec: 21600 },
  { jobName: "diff-1-5b", project: "Diffusion", status: "completed", gpuMemMax: 12000, durationSec: 5400 },
  { jobName: "vit-l16", project: "ViT", status: "queued", gpuMemMax: 6400, durationSec: 900 },
  { jobName: "rlhf-2", project: "RLHF", status: "running", gpuMemMax: 36000, durationSec: 18000 },
];

export const gpuHistory: { time: string; mb: number }[] = [
  { time: "09:00", mb: 12000 },
  { time: "09:15", mb: 18000 },
  { time: "09:30", mb: 24000 },
  { time: "09:45", mb: 30000 },
  { time: "10:00", mb: 28000 },
  { time: "10:15", mb: 32000 },
  { time: "10:30", mb: 40000 },
  { time: "10:45", mb: 36000 },
  { time: "11:00", mb: 44000 },
  { time: "11:15", mb: 48000 },
];
