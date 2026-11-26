"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FiPlay, FiRefreshCw, FiCpu, FiTerminal, FiLayers, FiSettings, FiGrid, FiActivity, FiUsers } from "react-icons/fi";
import { SiExpo } from "react-icons/si";

// Tech stack SVGs
import PythonIcon from "@/assets/python.svg";
import FastApiIcon from "@/assets/fastapi.svg";
import OpenAiIcon from "@/assets/openai.svg";
import LangchainIcon from "@/assets/langchain.svg";
import ReactIcon from "@/assets/react.svg";
import NextIcon from "@/assets/next.svg";
import DockerIcon from "@/assets/docker.svg";
import SupabaseIcon from "@/assets/supabase.png";

const BentoGrid = () => {
  // ==========================================
  // 1. AetherNet Swarm Simulator (Canvas Node Graph)
  // ==========================================
  const [swarmState, setSwarmState] = useState<"idle" | "planning" | "coding" | "auditing" | "completed">("idle");
  const [swarmLogs, setSwarmLogs] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  // Canvas nodes configuration
  const nodes = [
    { id: "planner", x: 70, y: 110, label: "Planner Agent", color: "#6366f1" },
    { id: "coder", x: 260, y: 50, label: "Coder Agent", color: "#06b6d4" },
    { id: "auditor", x: 260, y: 170, label: "Auditor Agent", color: "#a855f7" }
  ];

  // Draw & Animate swarm event mesh
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    const render = () => {
      time += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Connection Lines
      nodes.forEach((n1) => {
        nodes.forEach((n2) => {
          if (n1.id !== n2.id) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      // Animate pulsing connections based on active agent
      if (swarmState === "planning") {
        drawPulseLine(ctx, nodes[0], nodes[1], time, "#6366f1");
      } else if (swarmState === "coding") {
        drawPulseLine(ctx, nodes[1], nodes[2], time, "#06b6d4");
      } else if (swarmState === "auditing") {
        drawPulseLine(ctx, nodes[2], nodes[0], time, "#a855f7");
      }

      // Draw Nodes
      nodes.forEach((n) => {
        const isActive =
          (swarmState === "planning" && n.id === "planner") ||
          (swarmState === "coding" && n.id === "coder") ||
          (swarmState === "auditing" && n.id === "auditor");

        // Glow effect for active node
        if (isActive) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 24, 0, Math.PI * 2);
          ctx.fillStyle = `${n.color}15`;
          ctx.fill();
          ctx.strokeStyle = `${n.color}50`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? n.color : "#27272a";
        ctx.fill();
        ctx.strokeStyle = isActive ? "#ffffff" : "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Node Label
        ctx.fillStyle = isActive ? "#ffffff" : "#a1a1aa";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y - 14);
      });

      animationRef.current = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [swarmState]);

  const drawPulseLine = (ctx: CanvasRenderingContext2D, n1: any, n2: any, time: number, color: string) => {
    ctx.beginPath();
    ctx.moveTo(n1.x, n1.y);
    ctx.lineTo(n2.x, n2.y);
    ctx.strokeStyle = `${color}30`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Pulse dot along line
    const dx = n2.x - n1.x;
    const dy = n2.y - n1.y;
    const progress = (time % 2) / 2;
    const px = n1.x + dx * progress;
    const py = n1.y + dy * progress;

    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    ctx.fill();
    ctx.shadowBlur = 0; // reset
  };

  const triggerSwarmSimulation = async () => {
    setSwarmState("planning");
    setSwarmLogs(["[Swarm] Event mesh initialized. Active agent: PlannerAgent", "[Planner] Generating swarm execution plan for AetherNet query..."]);
    
    await new Promise((r) => setTimeout(r, 1500));
    setSwarmState("coding");
    setSwarmLogs((prev) => [
      ...prev,
      "[Planner -> Coder] State token emitted. Task: 'Compile NextJS middleware router & gRPC endpoint.'",
      "[Coder] Active. Compiling JSI hooks, binding memory stacks..."
    ]);

    await new Promise((r) => setTimeout(r, 1800));
    setSwarmState("auditing");
    setSwarmLogs((prev) => [
      ...prev,
      "[Coder -> Auditor] Code generated. Commencing code graph and security audits.",
      "[Auditor] Active. Running memory leak checking on raw JSI memory heaps..."
    ]);

    await new Promise((r) => setTimeout(r, 1800));
    setSwarmState("completed");
    setSwarmLogs((prev) => [
      ...prev,
      "[Auditor -> Planner] 0 anomalies found. Build approved. Merging changes.",
      "[Swarm] Job completed successfully in 5.1s. Active agents returned to standby."
    ]);
  };

  // ==========================================
  // 2. SynapseDB Vector space Visualizer (Canvas Particles)
  // ==========================================
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 100, y: 100 });
  const [hoveredParticle, setHoveredParticle] = useState<string>("SynapseDB Index");

  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Generate random mock embedding vectors in 2D space
    const particles = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * (canvas.width - 20) + 10,
      y: Math.random() * (canvas.height - 20) + 10,
      id: `Vector_${100 + i}`,
      radius: Math.random() * 2 + 1.5,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.2 + 0.1
    }));

    let animeId: number;
    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw HNSW graph boundaries
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, 60, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.stroke();

      // Update & Draw particles
      particles.forEach((p) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;

        // Boundaries check
        if (p.x < 5 || p.x > canvas.width - 5) p.angle = Math.PI - p.angle;
        if (p.y < 5 || p.y > canvas.height - 5) p.angle = -p.angle;

        // Distance to cursor (query vector)
        const dist = Math.hypot(p.x - mousePos.x, p.y - mousePos.y);
        const isClose = dist < 45;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isClose ? p.radius + 1.5 : p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isClose ? "#06b6d4" : "rgba(255, 255, 255, 0.2)";
        ctx.shadowBlur = isClose ? 10 : 0;
        ctx.shadowColor = "#06b6d4";
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Draw connections to cursor
        if (isClose) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mousePos.x, mousePos.y);
          ctx.strokeStyle = "rgba(6, 182, 212, 0.2)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      // Draw central query dot
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#ffffff";
      ctx.fill();
      ctx.shadowBlur = 0;

      animeId = requestAnimationFrame(animateParticles);
    };

    animateParticles();
    return () => cancelAnimationFrame(animeId);
  }, [mousePos]);

  // ==========================================
  // 3. EdgePersonalize CMS Simulator
  // ==========================================
  const [personalization, setPersonalization] = useState<"github" | "yc" | "saas">("github");
  const [edgeTrace, setEdgeTrace] = useState<string>("[Edge] Standby. Select profile...");
  const [edgeTime, setEdgeTime] = useState<number>(0);

  const triggerEdgePersonalize = (type: "github" | "yc" | "saas") => {
    setPersonalization(type);
    const start = performance.now();
    
    // Simulate Middleware processing log
    const trace = 
      type === "github" 
        ? `[Edge Middleware] Routing matched path '/'
[Edge Cache] Cache hit for 'layout_rules_github'
[Edge Middleware] Executed HTMLRewriter:
   - Header updated to Developer focus
   - Primary Accent switched to GitHub Emerald
[Edge] HTML served in 18.2ms.`
        : type === "yc"
        ? `[Edge Middleware] Routing matched path '/'
[Edge Cache] Cache hit for 'layout_rules_yc'
[Edge Middleware] Executed HTMLRewriter:
   - Copy changed to Startup & Scaling focus
   - Secondary CTA modified: 'Download pitch PDF'
[Edge] HTML served in 22.4ms.`
        : `[Edge Middleware] Routing matched path '/'
[Edge Cache] Cache hit for 'layout_rules_saas'
[Edge Middleware] Executed HTMLRewriter:
   - Title set to Performance focus
   - Themes set to Glassmorphic Cyan
[Edge] HTML served in 19.8ms.`;

    setEdgeTrace(trace);
  };

  // ==========================================
  // 4. NovaOS Mobile Simulator Logs
  // ==========================================
  const [mobileLogs, setMobileLogs] = useState<string[]>([
    "JSI Bridge initialized in 14ms",
    "Loading llama-3-3b-q4.gguf...",
    "System RAM limits: 3.4GB allocatable",
    "Model weights mapped to virtual memory successfully (mmap)"
  ]);
  const [sensorValues, setSensorValues] = useState({
    gps: "6.5244 N, 3.3792 E",
    steps: 4200,
    cal: "2 active alerts"
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 w-full pad-auto py-10">
      
      {/* 1. AetherNet Swarm Simulator (Span 4 Cols) */}
      <div className="md:col-span-4 border border-white/10 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] transition-colors p-6 overflow-hidden relative flex flex-col justify-between group glow-indigo">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                <FiUsers size={18} />
              </span>
              <div>
                <h3 className="text-md font-semibold text-white">AetherNet Swarm Coordinator</h3>
                <p className="text-xs text-white/50">Multi-agent LangGraph system topologies</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              {swarmState !== "idle" && (
                <button
                  onClick={() => {
                    setSwarmState("idle");
                    setSwarmLogs([]);
                  }}
                  className="p-1 text-[10px] border border-white/10 hover:border-white/20 text-white/70 rounded-md cursor-pointer flex items-center gap-1 hover:text-white"
                >
                  <FiRefreshCw size={10} /> Reset
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-6">
            
            {/* Visual Swarm Mesh Canvas */}
            <div className="lg:col-span-6 bg-black/40 border border-white/5 rounded-xl flex items-center justify-center p-2 relative h-[220px]">
              <canvas
                ref={canvasRef}
                width={330}
                height={200}
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-2 right-2 text-[8px] font-mono text-white/20">langgraph-engine-v1</span>
            </div>

            {/* Dynamic Swarm Execution Logs */}
            <div className="lg:col-span-6 bg-black/50 border border-white/5 rounded-xl p-4 font-mono text-[10px] h-[220px] overflow-y-auto space-y-1.5 scrollbar-thin">
              {swarmLogs.length === 0 ? (
                <div className="text-white/30 h-full flex flex-col justify-center items-center italic text-center p-2">
                  <FiActivity className="w-8 h-8 text-white/10 mb-2 animate-pulse" />
                  <span>Click trigger below to trace state loops and token exchanges.</span>
                </div>
              ) : (
                swarmLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`${
                      log.startsWith("[Swarm]")
                        ? "text-indigo-400 font-semibold"
                        : log.startsWith("[Planner ->")
                        ? "text-cyan-400"
                        : log.startsWith("[Auditor ->")
                        ? "text-purple-400"
                        : "text-white/75"
                    }`}
                  >
                    {log}
                  </div>
                ))
              )}
              {swarmState === "planning" && <p className="text-indigo-400 animate-pulse">● PlannerAgent is generating task graph...</p>}
              {swarmState === "coding" && <p className="text-cyan-400 animate-pulse">● CoderAgent is compiling bundle dependencies...</p>}
              {swarmState === "auditing" && <p className="text-purple-400 animate-pulse">● AuditorAgent is executing sandbox vulnerability audits...</p>}
            </div>

          </div>
        </div>

        {/* Action Button bar */}
        <div className="flex justify-between items-center mt-6 border-t border-white/5 pt-4">
          <div className="flex gap-4 text-[10px] text-white/30 font-mono">
            <span className={swarmState === "planning" ? "text-indigo-400 font-bold" : ""}>1. Planning</span>
            <span className={swarmState === "coding" ? "text-cyan-400 font-bold" : ""}>2. Coding</span>
            <span className={swarmState === "auditing" ? "text-purple-400 font-bold" : ""}>3. Auditing</span>
          </div>

          {swarmState === "idle" && (
            <button
              onClick={triggerSwarmSimulation}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FiPlay size={12} /> Trigger Swarm
            </button>
          )}
        </div>
      </div>

      {/* 2. SynapseDB Embedding Cluster (Span 2 Cols) */}
      <div className="md:col-span-2 border border-white/10 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] transition-colors p-6 flex flex-col items-center justify-between overflow-hidden relative glow-cyan min-h-[400px]">
        <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-full mb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-cyan-400"><FiGrid size={16} /></span>
            <h3 className="text-md font-semibold text-white">SynapseDB Cluster</h3>
          </div>
          <p className="text-xs text-white/50">HNSW Graph visualizer (Rust + WASM)</p>
        </div>

        {/* Interactive Particle space canvas */}
        <div 
          className="w-full bg-black/40 border border-white/5 rounded-xl h-44 relative overflow-hidden cursor-crosshair"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setMousePos({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top
            });
          }}
        >
          <canvas
            ref={particleCanvasRef}
            width={180}
            height={176}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-2 left-2 text-[8px] bg-cyan-500/15 text-cyan-400 border border-cyan-500/10 px-1.5 py-0.5 rounded-sm">HNSW Space</span>
        </div>

        {/* Metrics info */}
        <div className="w-full space-y-1.5 mt-4 border-t border-white/5 pt-4 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-white/40">Query latency</span>
            <span className="text-cyan-400">0.42ms</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Dimensions</span>
            <span className="text-white/80">1536 (Cosine)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Compiled target</span>
            <span className="text-white/80">wasm32-unknown</span>
          </div>
        </div>
      </div>

      {/* 3. EdgePersonalize CMS Simulator (Span 3 Cols) */}
      <div 
        className={`md:col-span-3 border rounded-2xl bg-white/[0.01] transition-all duration-300 p-6 flex flex-col justify-between relative glow-purple min-h-[350px] ${
          personalization === "github" 
            ? "border-emerald-500/20 bg-emerald-950/[0.01]" 
            : personalization === "yc" 
            ? "border-amber-500/20 bg-amber-950/[0.01]" 
            : "border-cyan-500/20 bg-cyan-950/[0.01]"
        }`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-purple-400"><FiLayers size={16} /></span>
              <h3 className="text-md font-semibold text-white">EdgePersonalize CMS</h3>
            </div>
            
            {/* Persona toggles */}
            <select
              value={personalization}
              onChange={(e) => triggerEdgePersonalize(e.target.value as any)}
              className="bg-black/50 border border-white/10 rounded-md px-2 py-1 text-[10px] text-white focus:outline-none cursor-pointer"
            >
              <option value="github">GitHub Recruiter</option>
              <option value="yc">Startup VC</option>
              <option value="saas">SaaS Founder</option>
            </select>
          </div>

          <p className="text-xs text-white/50 mb-4">Simulating dynamic HTML rewrites at Vercel Edge Middleware</p>

          {/* Persona visual change box */}
          <div className="border border-white/5 bg-black/60 rounded-xl p-4 min-h-[120px] transition-colors duration-300 flex flex-col justify-between">
            <div>
              {personalization === "github" ? (
                <>
                  <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-mono">Profile: Git Recruiter</span>
                  <h4 className="text-sm font-semibold mt-2 text-white">✓ Code Audits & Commit Metrics</h4>
                  <p className="text-[10px] text-white/60 mt-1 leading-normal">Exposes Git graphs, direct links to TypeScript schemas, Docker files, and WASM code compilers.</p>
                </>
              ) : personalization === "yc" ? (
                <>
                  <span className="text-[8px] bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-mono">Profile: Startup VC</span>
                  <h4 className="text-sm font-semibold mt-2 text-white">📈 Product Valuations & MVPs</h4>
                  <p className="text-[10px] text-white/60 mt-1 leading-normal">Exposes MRR analytics integrations, cost saving metrics, and agent task completion efficiency stats.</p>
                </>
              ) : (
                <>
                  <span className="text-[8px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-mono">Profile: SaaS Founder</span>
                  <h4 className="text-sm font-semibold mt-2 text-white">⚡ Speed & Conversion Metrics</h4>
                  <p className="text-[10px] text-white/60 mt-1 leading-normal">Exposes Core Web Vitals targets, Edge middleware latency metrics, and Lighthouse audit graphs.</p>
                </>
              )}
            </div>

            <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5 text-[9px] text-white/30 font-mono">
              <span>Layout Shift: 0.00 CLS</span>
              <span>Personalization active</span>
            </div>
          </div>
        </div>

        {/* Middleware trace output */}
        <div className="bg-black/80 border border-white/5 rounded-lg p-2.5 mt-3 font-mono text-[9px] text-white/50 leading-relaxed min-h-[80px]">
          {edgeTrace.split("\n").map((line, i) => (
            <p key={i} className={line.startsWith("[Edge") ? "text-purple-400" : ""}>{line}</p>
          ))}
        </div>
      </div>

      {/* 4. NovaOS Mobile Viewport Logs (Span 3 Cols) */}
      <div className="md:col-span-3 border border-white/10 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] p-6 flex flex-col justify-between glow-indigo relative min-h-[350px]">
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-indigo-400"><SiExpo size={16} /></span>
                <h3 className="text-md font-semibold text-white">NovaOS Mobile (Local AI)</h3>
              </div>
              <span className="text-[9px] px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full font-mono">
                llama.cpp JSI
              </span>
            </div>
            <p className="text-xs text-white/50 mb-4">Native C++ model compiler logs on iOS / Android hardware</p>

            {/* JSI Execution Logs */}
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 h-40 overflow-y-auto text-[10px] font-mono space-y-1.5 scrollbar-thin">
              {mobileLogs.map((log, idx) => (
                <div key={idx} className="text-white/60">
                  <span className="text-indigo-400 mr-1.5">&gt;</span>
                  {log}
                </div>
              ))}
              <div className="text-indigo-400 animate-pulse flex items-center gap-1 mt-1">
                <span>● awaiting phone sensor tokens...</span>
              </div>
            </div>
          </div>

          {/* Sensor metrics bindings */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/5 text-[9px] font-mono text-center">
            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-1.5">
              <p className="text-white/30">GPS sensor</p>
              <p className="text-emerald-400 mt-0.5 truncate">{sensorValues.gps}</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-1.5">
              <p className="text-white/30">Pedometer</p>
              <p className="text-cyan-400 mt-0.5 truncate">{sensorValues.steps} steps</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-1.5">
              <p className="text-white/30">Calendar</p>
              <p className="text-purple-400 mt-0.5 truncate">{sensorValues.cal}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default BentoGrid;
