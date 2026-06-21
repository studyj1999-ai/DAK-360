"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Video, Filter, Play, Eye, Clock, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { videoResources } from "@/data/postalData";

const examFilters = ["All", "GDS-MTS", "Postman", "Mail Guard", "PA-SA", "IP", "ASP"];

export default function VideoLibrary() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? videoResources
        : videoResources.filter((v) => v.exam === filter),
    [filter]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Video className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Video Library</h1>
            <p className="text-sm text-muted-foreground">
              Curated YouTube lectures from trusted postal exam preparation channels.
            </p>
          </div>
        </div>
      </header>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {examFilters.map((ex) => (
          <Button
            key={ex}
            variant={filter === ex ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(ex)}
            className="text-xs"
          >
            {ex}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((v, i) => (
          <motion.a
            key={v.id}
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group"
          >
            <Card className="overflow-hidden dak-card-hover h-full">
              <div className="aspect-video bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="relative h-16 w-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                  <Play className="h-7 w-7 text-red-600 ml-1" fill="currentColor" />
                </div>
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                  {v.duration}
                </div>
                <div className="absolute bottom-2 left-2 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                  YouTube
                </div>
              </div>
              <div className="p-4">
                <Badge variant="secondary" className="mb-2 text-xs">
                  {v.exam} · {v.topic}
                </Badge>
                <h3 className="font-bold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {v.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium">{v.channel}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" /> {v.views}
                  </span>
                </div>
                <div className="mt-3 text-xs text-primary flex items-center gap-1 font-semibold">
                  Watch Now <ExternalLink className="h-3 w-3" />
                </div>
              </div>
            </Card>
          </motion.a>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-12 text-center">
          <Video className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-muted-foreground">No videos for this exam yet.</p>
        </Card>
      )}

      <Card className="p-4 bg-muted/30 border-dashed">
        <p className="text-xs text-muted-foreground text-center">
          <Clock className="h-3 w-3 inline mr-1" />
          Video links open external YouTube searches. Always verify the credibility of channels
          before relying on content for exam preparation.
        </p>
      </Card>
    </div>
  );
}
