"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Network,
  BookOpen,
  FileText,
  FileStack,
  Brain,
  GraduationCap,
  Hash,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Maximize,
  Package,
  ShieldCheck,
  Search,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { graphNodes, graphEdges, type GraphNode } from "@/data/dakOSData";

const NODE_TYPE_CONFIG = {
  Manual: { color: "#dc2626", icon: BookOpen, size: 28 },
  Rule: { color: "#ea580c", icon: FileText, size: 22 },
  Circular: { color: "#d97706", icon: FileStack, size: 22 },
  Topic: { color: "#b91c1c", icon: Hash, size: 20 },
  Question: { color: "#7c2d12", icon: Brain, size: 18 },
  Exam: { color: "#991b1b", icon: GraduationCap, size: 24 },
  Notification: { color: "#f59e0b", icon: Sparkles, size: 18 },
  Product: { color: "#16a34a", icon: Package, size: 24 },
  Claim: { color: "#7c3aed", icon: ShieldCheck, size: 22 },
};

const RELATION_COLORS: Record<string, string> = {
  CONTAINS: "#dc2626",
  REFERENCED_IN: "#ea580c",
  APPEARS_IN: "#d97706",
  BELONGS_TO: "#b91c1c",
  UPDATES: "#7c2d12",
  RELATED_TO: "#f59e0b",
  SIMILAR_TO: "#991b1b",
  GOVERNED_BY: "#16a34a",
  HAS_CLAIM: "#7c3aed",
  AFFECTED_BY: "#0891b2",
  REQUIRES: "#9333ea",
  BASED_ON: "#6366f1",
};

// Layout: position nodes by type in concentric rings
function computeLayout(nodes: GraphNode[]): Map<string, { x: number; y: number }> {
  const layout = new Map<string, { x: number; y: number }>();
  const cx = 400, cy = 300;

  // Group by type
  const groups: Record<string, GraphNode[]> = {};
  nodes.forEach((n) => {
    if (!groups[n.type]) groups[n.type] = [];
    groups[n.type].push(n);
  });

  // Order types by hierarchy: Manual -> Rule -> Topic -> Question -> Exam -> Circular
  const typeOrder: GraphNode["type"][] = ["Manual", "Rule", "Topic", "Question", "Exam", "Circular", "Notification"];
  const ringRadii = [0, 110, 200, 280, 360, 200, 360];

  typeOrder.forEach((type, ringIdx) => {
    const group = groups[type];
    if (!group || group.length === 0) return;
    const r = ringRadii[ringIdx];
    if (r === 0) {
      // Center ring: spread manuals in a tight circle
      group.forEach((n, i) => {
        const angle = (i / group.length) * Math.PI * 2 - Math.PI / 2;
        layout.set(n.id, { x: cx + Math.cos(angle) * 60, y: cy + Math.sin(angle) * 60 });
      });
    } else {
      group.forEach((n, i) => {
        const angle = (i / group.length) * Math.PI * 2 - Math.PI / 2 + ringIdx * 0.2;
        layout.set(n.id, { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
      });
    }
  });

  return layout;
}

export default function KnowledgeGraphExplorer() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [filter, setFilter] = useState<GraphNode["type"] | "All">("All");
  const [zoom, setZoom] = useState(1);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const layout = useMemo(() => computeLayout(graphNodes), []);

  const visibleNodes = useMemo(() => {
    if (filter === "All") return graphNodes;
    // Always include connected nodes
    const direct = graphNodes.filter((n) => n.type === filter);
    const connectedIds = new Set<string>();
    direct.forEach((n) => {
      graphEdges.forEach((e) => {
        if (e.source === n.id) connectedIds.add(e.target);
        if (e.target === n.id) connectedIds.add(e.source);
      });
    });
    return graphNodes.filter((n) => n.type === filter || connectedIds.has(n.id));
  }, [filter]);

  const visibleNodeIds = new Set(visibleNodes.map((n) => n.id));
  const visibleEdges = graphEdges.filter((e) => visibleNodeIds.has(e.source) && visibleNodeIds.has(e.target));

  // Adjacency for selected node
  const connectedToSelected = useMemo(() => {
    if (!selectedNode) return new Set<string>();
    const set = new Set<string>();
    graphEdges.forEach((e) => {
      if (e.source === selectedNode) set.add(e.target);
      if (e.target === selectedNode) set.add(e.source);
    });
    return set;
  }, [selectedNode]);

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Network className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Knowledge Graph Explorer</h1>
            <Badge variant="outline" className="text-[10px] py-0">INSTITUTIONAL MEMORY</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {graphNodes.length} nodes · {graphEdges.length} relationships · Manuals → Rules → Circulars → Questions → Exams
          </p>
        </div>
      </header>

      {/* Legend & Controls */}
      <Card className="p-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Filter by type:</span>
            <Button variant={filter === "All" ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setFilter("All")}>
              All
            </Button>
            {Object.entries(NODE_TYPE_CONFIG).map(([type, cfg]) => (
              <Button
                key={type}
                variant={filter === type ? "default" : "outline"}
                size="sm"
                className="text-xs h-7"
                onClick={() => setFilter(type as GraphNode["type"])}
                style={filter === type ? { backgroundColor: cfg.color } : {}}
              >
                <span className="h-2 w-2 rounded-full mr-1" style={{ backgroundColor: cfg.color }} />
                {type}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}>
              <ZoomOut className="h-3.5 w-3.5" />
            </Button>
            <span className="text-xs font-mono w-12 text-center">{Math.round(zoom * 100)}%</span>
            <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => setZoom((z) => Math.min(2, z + 0.2))}>
              <ZoomIn className="h-3.5 w-3.5" />
            </Button>
            <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => setZoom(1)}>
              <Maximize className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Graph Canvas */}
        <Card className="lg:col-span-3 p-0 overflow-hidden">
          <div className="relative bg-gradient-to-br from-orange-50/30 to-red-50/30 dark:from-orange-950/10 dark:to-red-950/10 h-[500px] overflow-hidden">
            <svg
              viewBox="0 0 800 600"
              className="w-full h-full"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
            >
              {/* Edges */}
              {visibleEdges.map((edge, i) => {
                const src = layout.get(edge.source);
                const tgt = layout.get(edge.target);
                if (!src || !tgt) return null;
                const isHighlighted = selectedNode && (edge.source === selectedNode || edge.target === selectedNode);
                return (
                  <g key={i}>
                    <line
                      x1={src.x} y1={src.y}
                      x2={tgt.x} y2={tgt.y}
                      stroke={RELATION_COLORS[edge.relation] || "#999"}
                      strokeWidth={isHighlighted ? 2.5 : 1}
                      strokeOpacity={isHighlighted ? 0.9 : selectedNode ? 0.1 : 0.4}
                      strokeDasharray={edge.relation === "UPDATES" ? "5,3" : undefined}
                    />
                    {isHighlighted && (
                      <text
                        x={(src.x + tgt.x) / 2}
                        y={(src.y + tgt.y) / 2 - 4}
                        fontSize="8"
                        fill={RELATION_COLORS[edge.relation] || "#999"}
                        textAnchor="middle"
                        className="font-mono"
                      >
                        {edge.relation}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {visibleNodes.map((node) => {
                const pos = layout.get(node.id);
                if (!pos) return null;
                const cfg = NODE_TYPE_CONFIG[node.type];
                const isSelected = selectedNode === node.id;
                const isConnected = connectedToSelected.has(node.id);
                const isHovered = hoveredNode === node.id;
                const dimmed = selectedNode && !isSelected && !isConnected;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedNode(isSelected ? null : node.id)}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{ cursor: "pointer", opacity: dimmed ? 0.3 : 1 }}
                  >
                    <circle
                      r={cfg.size / 2 + (isSelected ? 4 : 0)}
                      fill={cfg.color}
                      stroke={isSelected ? "#fff" : "rgba(255,255,255,0.5)"}
                      strokeWidth={isSelected ? 3 : 1.5}
                      style={{ filter: isHovered ? "brightness(1.2)" : "none", transition: "all 0.2s" }}
                    />
                    <text
                      y={cfg.size / 2 + 12}
                      fontSize="9"
                      fill="currentColor"
                      textAnchor="middle"
                      className="font-semibold pointer-events-none"
                      style={{ fill: "var(--foreground)" }}
                    >
                      {node.label.length > 18 ? node.label.slice(0, 17) + "…" : node.label}
                    </text>
                    <text
                      y={3}
                      fontSize="9"
                      fill="white"
                      textAnchor="middle"
                      className="font-bold pointer-events-none"
                    >
                      {node.type[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Stats overlay */}
            <div className="absolute top-3 left-3 bg-card/80 backdrop-blur border border-border rounded-md px-3 py-1.5 text-xs">
              <div className="font-semibold">{visibleNodes.length} nodes · {visibleEdges.length} edges</div>
              {selectedNode && (
                <div className="text-[10px] text-muted-foreground mt-0.5">
                  {connectedToSelected.size} direct connections highlighted
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Side Panel */}
        <Card className="p-4">
          {selectedNode ? (
            (() => {
              const node = graphNodes.find((n) => n.id === selectedNode);
              if (!node) return null;
              const cfg = NODE_TYPE_CONFIG[node.type];
              const Icon = cfg.icon;
              const connections = graphEdges.filter((e) => e.source === node.id || e.target === node.id);
              return (
                <motion.div
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2 pb-3 border-b border-border">
                    <div className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: cfg.color }}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="text-[9px] py-0">{node.type}</Badge>
                      <div className="font-bold text-sm mt-0.5">{node.label}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1.5">
                      Relationships ({connections.length})
                    </div>
                    <div className="space-y-1.5 max-h-72 overflow-y-auto dak-scroll">
                      {connections.map((c, i) => {
                        const otherId = c.source === node.id ? c.target : c.source;
                        const other = graphNodes.find((n) => n.id === otherId);
                        const isOutgoing = c.source === node.id;
                        if (!other) return null;
                        return (
                          <button
                            key={i}
                            onClick={() => setSelectedNode(other.id)}
                            className="w-full flex items-center gap-1.5 p-1.5 rounded border border-border hover:bg-muted/40 transition-colors text-left"
                          >
                            <span className="text-[10px] font-mono px-1 rounded" style={{ backgroundColor: RELATION_COLORS[c.relation] + "20", color: RELATION_COLORS[c.relation] }}>
                              {isOutgoing ? "→" : "←"} {c.relation}
                            </span>
                            <span className="text-xs font-medium truncate flex-1">{other.label}</span>
                            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: NODE_TYPE_CONFIG[other.type].color }} />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full" onClick={() => setSelectedNode(null)}>
                    Clear selection
                  </Button>
                </motion.div>
              );
            })()
          ) : (
            <div className="text-center py-8">
              <Network className="h-10 w-10 mx-auto text-muted-foreground mb-2 opacity-50" />
              <p className="text-xs text-muted-foreground">
                Click any node to explore its relationships. Use the filter buttons to focus on a specific entity type.
              </p>
              <div className="mt-4 space-y-2 text-left">
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Relationship types:</div>
                {Object.entries(RELATION_COLORS).map(([rel, color]) => (
                  <div key={rel} className="flex items-center gap-2 text-xs">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                    {rel.replace(/_/g, " ")}
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Knowledge Flow visualization */}
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" /> Knowledge Flow: Manuals → Rules → Circulars → Topics → Questions → Exams
        </h3>
        <div className="flex items-center gap-2 overflow-x-auto dak-scroll pb-2">
          {["Manuals", "Rules", "Circulars", "Topics", "Questions", "Mock Tests", "Knowledge Graph"].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-2 flex-shrink-0">
              <div
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${COLORS[i % COLORS.length]}, ${COLORS[(i + 1) % COLORS.length]})` }}
              >
                {step}
              </div>
              {i < arr.length - 1 && (
                <span className="text-muted-foreground">→</span>
              )}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-2 mt-3 text-center">
          {["Capture", "Organize", "Retrieve", "Teach", "Preserve"].map((goal) => (
            <div key={goal} className="rounded-lg bg-muted/30 p-2">
              <div className="text-[10px] uppercase text-muted-foreground">{goal}</div>
              <div className="text-xs font-bold text-primary">Knowledge</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

const COLORS = ["#dc2626", "#ea580c", "#d97706", "#b91c1c", "#7c2d12", "#f59e0b", "#991b1b"];
