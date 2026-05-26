"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { TrendingDown, Users, DollarSign } from "lucide-react";
import { economicMetrics } from "@/lib/data";

const inflationData = [
  {
    country: "Lao PDR",
    feb: 6.2,
    april: 10.0,
    increase: 3.8,
  },
  {
    country: "Pakistan",
    feb: 7.3,
    april: 10.9,
    increase: 3.6,
  },
];

const jobLossData = [
  {
    year: "2026",
    jobs: 14,
    label: "14 million",
  },
  {
    year: "2027",
    jobs: 38,
    label: "38 million",
  },
];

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

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 text-white p-3 rounded-lg shadow-xl">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-blue-400">{payload[0].value}M jobs</p>
      </div>
    );
  }
  return null;
};

export function EconomySection() {
  return (
    <section className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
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
            Economic Vulnerabilities
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            Market Responses & Job Losses
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-3xl"
            variants={itemVariants}
          >
            The disruption has triggered significant inflation spikes across Asia and
            threatens to eliminate millions of jobs globally.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="h-full">
              <Card className="border-0 shadow-xl h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-900/30 rounded-lg">
                      <TrendingDown className="w-5 h-5 text-orange-400" />
                    </div>
                    <CardTitle className="text-xl">Inflation Surges</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Monthly inflation rate increases (2026)
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={inflationData} layout="vertical" margin={{ left: 0, right: 20 }}>
                        <XAxis type="number" domain={[0, 12]} tickFormatter={(v) => `${v}%`} />
                        <YAxis type="category" dataKey="country" width={80} tick={{ fill: '#a1a1aa' }} />
                        <Tooltip
                          contentStyle={{
                            background: "#18181b",
                            border: "none",
                            borderRadius: "8px",
                            color: "#fff",
                          }}
                        />
                        <Bar dataKey="feb" fill="#94a3b8" name="February" radius={[0, 4, 4, 0]} />
                        <Bar dataKey="april" fill="#f97316" name="April" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded bg-slate-400" /> Feb Rate
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded bg-orange-500" /> April Rate
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="h-full">
              <Card className="border-0 shadow-xl h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-900/30 rounded-lg">
                      <Users className="w-5 h-5 text-red-400" />
                    </div>
                    <CardTitle className="text-xl">ILO Job Loss Projections</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    If oil prices remain 50% above early 2026 average
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={jobLossData} layout="vertical" margin={{ left: 0, right: 20 }}>
                        <XAxis type="number" domain={[0, 45]} tickFormatter={(v) => `${v}M`} />
                        <YAxis type="category" dataKey="year" width={60} tick={{ fill: '#a1a1aa' }} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="jobs" radius={[0, 4, 4, 0]}>
                          {jobLossData.map((_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={index === 0 ? "#ef4444" : "#991b1b"}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="p-3 bg-red-950/30 rounded-lg">
                      <p className="text-xs text-zinc-400">2026 Impact</p>
                      <p className="text-2xl font-bold text-red-400">14M</p>
                      <p className="text-xs text-zinc-400">full-time jobs</p>
                    </div>
                    <div className="p-3 bg-red-900/50 rounded-lg">
                      <p className="text-xs text-zinc-400">2027 Projection</p>
                      <p className="text-2xl font-bold text-red-300">38M</p>
                      <p className="text-xs text-zinc-400">full-time jobs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="mt-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-xl bg-gradient-to-r from-zinc-900 to-zinc-950 text-white overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 bg-emerald-500/20 rounded-xl">
                      <DollarSign className="w-8 h-8 text-emerald-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-zinc-400 mb-1">Real Labour Income Decline by 2027</p>
                    <p className="text-5xl font-bold text-emerald-400">
                      ${(economicMetrics.jobLossProjections.realLaborIncomeDeclineBy2027 / 1e12).toFixed(1)}T
                    </p>
                    <p className="text-zinc-400 text-sm mt-1">
                      Estimated global decline in real labour incomes
                    </p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div className="px-4 py-2 bg-white/10 rounded-lg">
                      <p className="text-zinc-400">Most Exposed</p>
                      <p className="font-semibold">Asia-Pacific</p>
                    </div>
                    <div className="px-4 py-2 bg-white/10 rounded-lg">
                      <p className="text-zinc-400">Also at Risk</p>
                      <p className="font-semibold">Arab States</p>
                    </div>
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