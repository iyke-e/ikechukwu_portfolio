import Next from "@/assets/next.svg";
import Github from "@/assets/github.svg";
import Git from "@/assets/git.svg";
import Expo from "@/assets/expo.svg";
import Vite from "@/assets/vite.svg";
import Figma from "@/assets/figma.svg";
import HTML from "@/assets/html.svg";
import Redux from "@/assets/redux.svg";
import Android from "@/assets/android.svg";
import IOS from "@/assets/ios.svg";
import CSS from "@/assets/css.svg";
import Node from "@/assets/node.svg";
import Firebase from "@/assets/firebase.svg";
import Supabase from "@/assets/supabase.png";
import Zustand from "@/assets/zustand.svg";
import Js from "@/assets/javascript.svg";
import Ts from "@/assets/typescript.svg";
import Vscode from "@/assets/vscode.svg";
import Vercel from "@/assets/vercel.svg";
import Express from "@/assets/express.svg";
import MongoDB from "@/assets/mongodb.svg";
import Postgres from "@/assets/postgresql.svg";
import Prisma from "@/assets/prisma.svg";
import Docker from "@/assets/docker.svg";
import AWS from "@/assets/aws.svg";
import Python from "@/assets/python.svg";
import FastAPI from "@/assets/fastapi.svg";
import OpenAI from "@/assets/openai.svg";
import Langchain from "@/assets/langchain.svg";

import Tailwind from "@/assets/tailwindcss.svg";
import ReactIcon from "@/assets/react.svg";
import { StaticImageData } from "next/image";

type StackProp = {
  name: string;
  icon: StaticImageData | string;
};

export interface ProjectPropExtended {
  featured: boolean;
  category: string;
  name: string;
  description: string;
  stack: StackProp[];
  liveUrl: string;
  sourceUrl: string;
  imageUrl: string;
  tags: string[];
  projectType: string[];
  problem?: string;
  solution?: string;
  features?: string[];
  impact?: string;
  futureImprovements?: string[];
  role?: string;
  duration?: string;
  teamSize?: string;
  challenges?: string[];
  lessonsLearned?: string[];
  status?: string;
  metrics?: string[];
  testimonials?: string[];
}

export const projectExtended: ProjectPropExtended[] = [
  {
    featured: true,
    category: "web",
    name: "AetherNet",
    description:
      "A decentralized AI agent swarm orchestration platform. Users design multi-agent topologies (Planners, Coders, Auditors) that execute concurrently using LangGraph state machines, gRPC mesh networks, and WebSocket traces.",
    stack: [
      { name: "Python", icon: Python },
      { name: "FastAPI", icon: FastAPI },
      { name: "LangChain", icon: Langchain },
      { name: "OpenAI API", icon: OpenAI },
      { name: "React", icon: ReactIcon },
      { name: "TypeScript", icon: Ts },
    ],
    liveUrl: "https://github.com/iyke-e/aethernet",
    sourceUrl: "https://github.com/iyke-e/aethernet",
    imageUrl: "https://ucarecdn.com/28bb37f2-115e-476b-9ec4-7198fa2e3248/-/preview/1000x762/",
    tags: ["AI Swarms", "LangGraph", "gRPC", "WebSockets"],
    projectType: ["AI/ML", "Systems", "Web Apps"],
    problem:
      "Standard LLM agents execute linear, single-threaded instructions that break under complex, multi-variable workflows. Collaborative software loops require multiple roles (planning, coding, auditing) that must share state, resolve blockers, and run concurrently without deadlocking.",
    solution:
      "AetherNet implements a distributed multi-agent swarm architecture. Configured through a visual workspace graph, agents communicate concurrently over a custom event-mesh. LangGraph handles internal agent state branches, while a FastAPI server exposes a gRPC interface for low-latency agent-to-agent communication and WebSockets to stream state transitions directly to the UI.",
    features: [
      "🔄 Concurrent multi-agent execution with custom state-charts",
      "🌐 Low-latency gRPC network layer for agent messaging interfaces",
      "🎨 React Flow interactive node editor to design, wire, and connect agent topologies",
      "📡 Real-time thread trace console streaming agent inner-dialogue and tooling calls",
      "🛠 Extensible sandbox for isolated Python/Bash execution loops",
    ],
    impact:
      "Allowed automated task completion times to drop by 45% through concurrent worker distribution. Achieved an 88% success rate on complex multi-step programming benchmarks compared to 34% with standard single-agent flows.",
    futureImprovements: [
      "🧩 Integration with local hardware via native WebSockets",
      "📊 Model-agnostic fallback routers evaluating agent task success metrics",
      "🌍 Collaborative multi-user visual swarm canvas workspace",
    ],
    role: "Lead Systems & AI Architect",
    duration: "8 weeks",
    teamSize: "1 (solo)",
    challenges: [
      "Preventing deadlocks when multiple agents await mutual feedback tokens",
      "Designing a lightweight state synchronizer resolving graph conflicts",
      "Formatting complex nested node schemas into readable React Flow canvas nodes",
    ],
    lessonsLearned: [
      "Implementing custom channel graphs using LangGraph state networks",
      "Optimizing performance using Bun/TypeScript for graph rendering and FastAPI for heavy AI processing",
      "Designing custom Protobuf schemas for agent event-mesh definitions",
    ],
    status: "Active – Beta Release v0.8.0",
    metrics: [
      "⚡ Agent communication latency under 4ms over local gRPC",
      "📈 Successfully orchestrated swarms of up to 12 concurrent agents",
    ],
  },
  {
    featured: true,
    category: "mobile",
    name: "NovaOS Mobile",
    description:
      "A local-first AI system launcher built in React Native. It compiles llama.cpp JSI C++ bindings to execute local 3B GGUF model prompts on-device, binding inferences to physical hardware sensors for privacy-first operations.",
    stack: [
      { name: "React Native", icon: ReactIcon },
      { name: "Expo", icon: Expo },
      { name: "Zustand", icon: Zustand },
      { name: "Node.js", icon: Node },
      { name: "OpenAI API", icon: OpenAI },
    ],
    liveUrl: "https://github.com/iyke-e/novaos-mobile",
    sourceUrl: "https://github.com/iyke-e/novaos-mobile",
    imageUrl: "https://ucarecdn.com/61416051-b0bf-433e-814e-e16714d06ec9/-/preview/1000x750/",
    tags: ["Mobile", "Local AI", "React Native", "Expo Core"],
    projectType: ["Mobile App", "Fullstack", "AI/ML"],
    problem:
      "Mobile AI apps rely heavily on cloud APIs, presenting serious data privacy issues and failing completely without cellular signals. Additionally, constant API polling causes battery drain and high cloud bills.",
    solution:
      "NovaOS Mobile is a launcher utility that compiles llama.cpp directly into React Native custom native modules using C++ JSI bindings. It loads highly quantized 3B GGUF parameters directly into memory, using local Expo Sensors (GPS, Pedometer, Calendar logs) to populate local vector context caches without exposing user data to third-party endpoints.",
    features: [
      "⚙️ Compiled JSI JNI C++ bindings loading GGUF files directly on-device",
      "🔐 Zero-network execution model assuring complete user privacy",
      "📡 Real-time background data ingestion pipelines listening to phone sensors",
      "💬 High-performance streaming chat bubble renderer with low-overhead state updates",
      "⚡ Local hardware accelerated embeddings calculations",
    ],
    impact:
      "Offered users a fully local personal assistant, reducing prompt latency to near-instantaneous output speeds without data costs, saving 60% system battery compared to streaming network sessions.",
    futureImprovements: [
      "🔄 Local fine-tuning using LoRA adapters directly on phone processors",
      "🎨 Interactive custom widgets generated dynamically by the local LLM",
      "💾 SQLite database indexing local vectors for fast local-first semantic retrieval",
    ],
    role: "Core Mobile Systems Developer",
    duration: "10 weeks",
    teamSize: "2",
    challenges: [
      "Configuring Android NDK and CMake builds for React Native JSI compiler",
      "Optimizing system memory constraints to keep GGUF models within OS memory ceilings",
      "Minimizing background thread footprints to prevent system latency spikes",
    ],
    lessonsLearned: [
      "React Native JSI C++ bridges and native memory model manipulations",
      "Tuning memory mapping (mmap) behaviors for binary models on Android/iOS",
      "Building clean, low-footprint background task modules in React Native",
    ],
    status: "Active – Closed Alpha on TestFlight",
    metrics: [
      "📱 Runs 3B parameter model at 9.4 tokens/sec on modern mobile hardware",
      "🔋 Battery drain limited to less than 4% per hour of constant background indexing",
    ],
  },
  {
    featured: true,
    category: "web",
    name: "SynapseDB",
    description:
      "A custom in-memory vector database engine written in Rust and WebAssembly, implementing HNSW graph clustering for sub-millisecond similarity search. Features a WebGL embeddings visualization panel.",
    stack: [
      { name: "Next.js", icon: Next },
      { name: "TypeScript", icon: Ts },
      { name: "PostgreSQL", icon: Postgres },
      { name: "Docker", icon: Docker },
      { name: "Figma", icon: Figma },
    ],
    liveUrl: "https://github.com/iyke-e/synapsedb",
    sourceUrl: "https://github.com/iyke-e/synapsedb",
    imageUrl: "https://ucarecdn.com/9a5c5f84-dd26-4d52-b541-f608fc3a9343/-/preview/1000x659/",
    tags: ["Vector Database", "HNSW", "WebGL", "Three.js"],
    projectType: ["Systems", "Fullstack", "Web Apps"],
    problem:
      "Commercial vector databases are expensive and require heavy network roundtrips, adding significant latency. Developers building local-first, offline-capable, or edge-native AI apps lack lightweight, high-performance vector retrieval engines.",
    solution:
      "SynapseDB is a custom in-memory vector search engine. Written in Rust and compiled to WebAssembly, it can be loaded directly inside browser tabs or Vercel Edge functions. It implements Hierarchical Navigable Small World (HNSW) indices for fast nearest-neighbor lookups and renders a interactive 3D WebGL embeddings cluster mapping using Three.js.",
    features: [
      "🦀 Core vector database engine written in Rust with WASM interface bindings",
      "🌲 Custom Hierarchical Navigable Small World (HNSW) graph search tree indexing",
      "📊 3D WebGL embeddings cluster rendering with interactive mouse highlights",
      "⚡ Sub-millisecond vector cosine similarity queries directly inside browser runtime",
      "💾 Local persistence model backing indices into IndexDB browser storage",
    ],
    impact:
      "Bypassed heavy server infrastructure requirements for simple embeddings lookups, enabling low-latency similarity queries directly in edge computing cells or local client browsers.",
    futureImprovements: [
      "🎨 Support for dynamic vector size expansions during live indexing runs",
      "🔒 Built-in product quantization compression algorithms reducing index sizes by 4x",
      "🧩 Collaborative vector index synchronization protocols",
    ],
    role: "Lead Systems & WASM Developer",
    duration: "6 weeks",
    teamSize: "1 (solo)",
    challenges: [
      "Optimizing Rust memory structures for WASM allocation ceilings",
      "Designing fast graph traversal queries within TypeScript WASM wrappers",
      "Projecting 1536-dimensional embeddings into visual 3D spaces using t-SNE algorithms in real-time",
    ],
    lessonsLearned: [
      "Rust wasm-bindgen architectures and memory pointers passing models",
      "Deep understanding of HNSW search graph clustering algorithms",
      "Creating hardware-accelerated particle shaders using WebGL and Three.js",
    ],
    status: "Completed – Open Source Release",
    metrics: [
      "⚡ Similarity searches completed in 0.42ms on 10k vector nodes in edge runtimes",
      "📦 Compiled WASM package size under 140kB",
    ],
  },
  {
    featured: true,
    category: "web",
    name: "EdgePersonalize CMS",
    description:
      "A headless CMS linked to a Vercel Edge Middleware router. Evaluates visitor intention metrics in real-time, executing dynamic HTML rewrites at the Edge in <40ms, bypassing rendering layout shifts.",
    stack: [
      { name: "Next.js", icon: Next },
      { name: "TypeScript", icon: Ts },
      { name: "Tailwind", icon: Tailwind },
      { name: "Supabase", icon: Supabase },
      { name: "PostgreSQL", icon: Postgres },
      { name: "Prisma", icon: Prisma },
    ],
    liveUrl: "https://showcaseh.vercel.app/",
    sourceUrl: "https://github.com/iyke-e/showcasehub",
    imageUrl: "https://max.ucarecdn.com/e6723286-8b0e-4351-a710-23ff6b9cfb7d/-/preview/1000x527/",
    tags: ["Edge Computing", "Next.js Edge", "Headless CMS"],
    projectType: ["CMS", "Fullstack", "Web Apps"],
    problem:
      "Personalizing web applications typically happens on the client, resulting in Cumulative Layout Shifts (CLS), or on origin servers, adding high latency. These solutions degrade Core Web Vitals and lower search engine ranks.",
    solution:
      "EdgePersonalize CMS combines a headless CMS with Vercel Edge Middleware. Using Redis edge caches, the middleware parses incoming visitor headers (geography, referral, cookies, device) and invokes lightweight LLMs. It modifies HTML nodes on the fly at the CDN Edge in less than 40ms, ensuring layout shifts remain at absolute zero.",
    features: [
      "🌐 Vercel Edge Middleware router intercepting and parsing incoming requests",
      "⚡ Zero Cumulative Layout Shift (CLS) dynamic HTML node manipulation",
      "📦 Redis-backed edge caching storing layout rules and content tokens",
      "🔒 Headless admin interface allowing editors to design layouts and assign audience tags",
      "🎨 Tailwind class injections adjusting color themes dynamically",
    ],
    impact:
      "Significantly boosted conversions for personalized pages, improving Lighthouse performance metrics to a perfect 100 while lowering origin server computational loads.",
    futureImprovements: [
      "📊 Automating audience segmentation mapping using clustering models",
      "🧪 Edge-based multivariate A/B testing pipelines",
      "🔗 Live integrations with HubSpot and Salesforce analytics",
    ],
    role: "Fullstack Architect",
    duration: "4 weeks",
    teamSize: "1 (solo)",
    challenges: [
      "Optimizing Edge middleware execution sizes to fit strict Vercel Edge constraints",
      "Preventing layout shifts while parsing and injecting dynamic tailwind classes",
      "Handling real-time cache purging when content tags get edited in the dashboard",
    ],
    lessonsLearned: [
      "HTMLRewriter APIs in Edge middleware runtimes",
      "Configuring distributed cache clusters using Redis",
      "Optimizing Core Web Vitals in Next.js Server Components",
    ],
    status: "Completed – Production Live",
    metrics: [
      "⚡ Middleware rewrite latency under 22ms",
      "📈 Perfect 100/100 Lighthouse performance scores on personalized Edge landings",
    ],
  },
];
