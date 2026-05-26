"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ship, AlertTriangle, Droplets } from "lucide-react";
import {
  economicMetrics,
  straitOfHormuz,
} from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export function GeopoliticsSection() {
  return (
    <section id="economic" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p
            className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-4"
            variants={itemVariants}
          >
            Geopolitical Shifts
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            The Strait of Hormuz Crisis
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-3xl"
            variants={itemVariants}
          >
            This critical maritime chokepoint handles approximately one-fifth of global
            oil supplies. The current disruption has sent shockwaves through global markets.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-zinc-900 to-zinc-950 text-white overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-red-500/20 rounded-lg">
                    <Ship className="w-6 h-6 text-red-400" />
                  </div>
                  <span className="text-red-400 text-sm font-medium uppercase tracking-wider">
                    Shipping Crisis
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-zinc-400 text-sm mb-2">Pre-Crisis Traffic</p>
                    <p className="text-5xl font-bold text-green-400">100+</p>
                    <p className="text-zinc-500 text-sm mt-1">ships daily</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm mb-2">Current Traffic</p>
                    <p className="text-5xl font-bold text-red-400">2-16</p>
                    <p className="text-zinc-500 text-sm mt-1">vessels per day</p>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2 text-zinc-300 text-sm">
                    <AlertTriangle className="w-4 h-4 text-yellow-500" />
                    <span>{straitOfHormuz.oilThroughput.shareOfGlobalSupplies} of global oil supplies at risk</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-600 to-blue-800 text-white h-full">
              <CardContent className="p-8 h-full flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Droplets className="w-6 h-6 text-blue-200" />
                </div>
                <p className="text-blue-200 text-sm font-medium mb-2">Daily Oil Throughput</p>
                <p className="text-6xl font-bold mb-2">
                  {straitOfHormuz.oilThroughput.dailyBarrels.toLocaleString()}
                </p>
                <p className="text-blue-200 text-lg">million barrels</p>
                <div className="mt-4 text-blue-100 text-sm">
                  20% of global oil supplies
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              label: "Global Growth Projection 2026",
              value: `${economicMetrics.globalGrowth.revisedProjection2026}%`,
              subtext: `Down from ${economicMetrics.globalGrowth.preCrisisProjection2025}%`,
              color: "text-red-500",
            },
            {
              label: "East Asia Growth 2026",
              value: `${economicMetrics.eastAsia.growth2026}%`,
              subtext: `Down from ${economicMetrics.eastAsia.growth2025}%`,
              color: "text-orange-500",
            },
            {
              label: "Currency Impact",
              value: "~10 Rs",
              subtext: "Additional cost per USD in Nepal",
              color: "text-purple-500",
            },
          ].map((item) => (
            <motion.div key={item.label} variants={itemVariants}>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                  <p className={`text-4xl font-bold ${item.color}`}>{item.value}</p>
                  <p className="text-xs text-muted-foreground mt-2">{item.subtext}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}