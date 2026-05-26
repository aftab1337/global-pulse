"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Bell, Building2, Scale } from "lucide-react";
import { multilateralInitiatives } from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const timelineItems = [
  {
    icon: Scale,
    title: "Climate Change as Legal Obligation",
    subtitle: "UN General Assembly Resolution",
    date: "May 2026",
    details: {
      vote: "141-8-28",
      description: "Landmark ICJ advisory opinion elevates climate action from political choice to legal duty under international law.",
      opposed: multilateralInitiatives.climateResolution.againstCountries,
    },
    color: "emerald",
    gradient: "from-emerald-900/60 to-zinc-900",
  },
  {
    icon: Bell,
    title: "Early Warnings for All",
    subtitle: "UN & World Meteorological Organization",
    date: "2026-2030",
    details: {
      description: "Ambitious initiative to protect everyone on Earth from hazardous weather, water, or climate events within five years.",
      goal: "Global coverage by 2030",
    },
    color: "blue",
    gradient: "from-blue-900/60 to-zinc-900",
  },
  {
    icon: Building2,
    title: "World Urban Forum (WUF13)",
    subtitle: "UN-Habitat • Baku, Azerbaijan",
    date: "May 2026",
    details: {
      description: "Addressing the global housing crisis affecting nearly 2.8 billion people.",
      stats: "1.1B in slums • 120M moved in last decade",
    },
    color: "purple",
    gradient: "from-purple-900/60 to-zinc-900",
  },
];

export function ClimateActionSection() {
  return (
    <section id="climate" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p
            className="text-emerald-400 text-sm font-medium tracking-widest uppercase mb-4"
            variants={itemVariants}
          >
            Multilateral Action
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            Global Governance Initiatives
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-3xl"
            variants={itemVariants}
          >
            Coordinated international action focusing on long-term challenges and
            preventative measures to build a more resilient and equitable global order.
          </motion.p>
        </motion.div>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 via-blue-500 to-purple-500" />

          <div className="space-y-8">
            {timelineItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={itemVariants}>
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 rounded-2xl bg-${item.color}-500/20 flex items-center justify-center border-4 border-zinc-100 dark:border-zinc-800 relative z-10`}>
                        <Icon className={`w-7 h-7 text-${item.color}-500`} />
                      </div>
                    </div>
                    <Card className={`flex-1 border-0 shadow-xl bg-gradient-to-r ${item.gradient}`}>
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div>
                            <CardTitle className="text-xl text-white">{item.title}</CardTitle>
                            <p className="text-sm text-zinc-400 mt-1">{item.subtitle}</p>
                          </div>
                          <Badge className="w-fit bg-white/10 text-white border-white/20">
                            {item.date}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                          {item.details.description}
                        </p>
                        {"vote" in item.details && (
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-2xl font-bold text-white">{item.details.vote}</span>
                            <span className="text-sm text-zinc-400">vote count</span>
                          </div>
                        )}
                        {"stats" in item.details && (
                          <p className="text-sm text-zinc-400 mb-3">{item.details.stats}</p>
                        )}
                        {"goal" in item.details && (
                          <p className="text-sm text-zinc-400 mb-3">{item.details.goal}</p>
                        )}
                        {"opposed" in item.details && item.details.opposed && (
                          <div className="flex flex-wrap gap-2">
                            <span className="text-xs text-zinc-500">Opposed:</span>
                            {item.details.opposed.map((country) => (
                              <Badge
                                key={country}
                                variant="outline"
                                className="text-xs border-white/20 text-zinc-400"
                              >
                                {country}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-xl bg-gradient-to-br from-cyan-900/40 to-zinc-900">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-500/20 rounded-xl">
                    <Globe className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg mb-2">Cultural Diplomacy</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      UNESCO International Museum Day 2026 celebrated globally with the theme
                      &ldquo;Museums Uniting a Divided World&rdquo; — from Fiji&apos;s traditional ceremonies
                      to Lima&apos;s International Jazz Day with sold-out concerts featuring artists
                      like Carlos Polo and 3ra Identidad.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}