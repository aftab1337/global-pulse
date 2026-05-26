"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { lgbtqRights } from "@/lib/data";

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

export function RightsSection() {
  return (
    <section id="rights" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p
            className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4"
            variants={itemVariants}
          >
            Social Movements
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            Global Rights Dichotomy
          </motion.h2>
          <motion.p
            className="text-lg text-zinc-400 max-w-3xl"
            variants={itemVariants}
          >
            A clear and concerning contrast: while some nations advance protections for
            sexual minorities, others enact harsher penalties, making LGBTQ+ rights a major
            fault line in contemporary global politics.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-green-900/40 to-zinc-900 h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-500/20 rounded-xl">
                      <TrendingUp className="w-7 h-7 text-green-400" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-white">Progress</CardTitle>
                      <p className="text-sm text-zinc-400">Decriminalization & Representation</p>
                    </div>
                  </div>
                  <Badge className="w-fit mt-2 bg-green-500/20 text-green-400 border-green-500/30">
                    3 Countries
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {lgbtqRights.progressing.map((item) => (
                    <div
                      key={item.country}
                      className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-white text-lg">
                          {item.country}
                        </span>
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      </div>
                      <p className="text-sm text-zinc-300">{item.action}</p>
                    </div>
                  ))}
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
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-red-900/40 to-zinc-900 h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-red-500/20 rounded-xl">
                      <TrendingDown className="w-7 h-7 text-red-400" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-white">Regression</CardTitle>
                      <p className="text-sm text-zinc-400">Criminalization & Increased Penalties</p>
                    </div>
                  </div>
                  <Badge variant="destructive" className="w-fit mt-2">
                    2 Countries
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {lgbtqRights.regressing.map((item) => (
                    <div
                      key={item.country}
                      className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-white text-lg">
                          {item.country}
                        </span>
                        <XCircle className="w-5 h-5 text-red-400" />
                      </div>
                      <p className="text-sm text-zinc-300">{item.action}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-xl bg-gradient-to-r from-amber-900/30 to-zinc-900">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-500/20 rounded-xl shrink-0">
                    <AlertCircle className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-2">
                      UN Human Rights Chief on Global Concerns
                    </p>
                    <p className="text-zinc-300 text-sm mb-4 leading-relaxed">
                      {lgbtqRights.globalConcern.statement}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs text-zinc-500">Reports of arrests in:</span>
                      {lgbtqRights.reportedArrests.map((country) => (
                        <Badge
                          key={country}
                          variant="outline"
                          className="text-xs border-amber-500/30 text-amber-400"
                        >
                          {country}
                        </Badge>
                      ))}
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