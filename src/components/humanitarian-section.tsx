"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Heart, Users, Shield, Activity, MapPin } from "lucide-react";
import { humanitarianFunding, ebolaOutbreak, conflictZones } from "@/lib/data";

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

export function HumanitarianSection() {
  const gazaFundingPercent = Math.round(
    (humanitarianFunding.gazaFlashAppeal.fundingReceived /
      humanitarianFunding.gazaFlashAppeal.amount) *
      100
  );

  return (
    <section id="humanitarian" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p
            className="text-red-400 text-sm font-medium tracking-widest uppercase mb-4"
            variants={itemVariants}
          >
            Humanitarian Frontlines
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            Crisis Response & Funding Gaps
          </motion.h2>
          <motion.p
            className="text-lg text-zinc-400 max-w-3xl"
            variants={itemVariants}
          >
            Multiple humanitarian crises demand urgent international attention, yet
            funding remains critically insufficient across all flashpoints.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-zinc-900 to-zinc-900/80 text-white overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-500/20 rounded-xl">
                      <AlertTriangle className="w-7 h-7 text-orange-400" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Gaza Flash Appeal</CardTitle>
                      <p className="text-sm text-zinc-400 mt-1">
                        UN-coordinated 2026 response for 3 million people
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="destructive"
                    className="text-xs bg-red-500/20 text-red-400 border-red-500/30"
                  >
                    Critically Underfunded
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="p-4 bg-white/5 rounded-xl">
                    <p className="text-zinc-400 text-sm mb-1">Goal</p>
                    <p className="text-3xl font-bold text-white">
                      ${(humanitarianFunding.gazaFlashAppeal.amount / 1e9).toFixed(1)}B
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl">
                    <p className="text-zinc-400 text-sm mb-1">Received</p>
                    <p className="text-3xl font-bold text-orange-400">
                      ${(humanitarianFunding.gazaFlashAppeal.fundingReceived / 1e9).toFixed(2)}B
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl">
                    <p className="text-zinc-400 text-sm mb-1">Gap</p>
                    <p className="text-3xl font-bold text-red-400">
                      ${((humanitarianFunding.gazaFlashAppeal.amount - humanitarianFunding.gazaFlashAppeal.fundingReceived) / 1e9).toFixed(1)}B
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl">
                    <p className="text-zinc-400 text-sm mb-1">Meals/Day</p>
                    <p className="text-3xl font-bold text-red-400">
                      {humanitarianFunding.gazaFlashAppeal.mealsServedDaily.current.toLocaleString()}
                    </p>
                    <p className="text-xs text-zinc-500">
                      (down from {humanitarianFunding.gazaFlashAppeal.mealsServedDaily.february.toLocaleString()})
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Funding Progress</span>
                    <span className="font-semibold text-white">{gazaFundingPercent}%</span>
                  </div>
                  <Progress
                    value={gazaFundingPercent}
                    className="h-4 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-orange-500 [&>div]:to-red-500"
                  />
                  <p className="text-xs text-zinc-500">
                    Only {humanitarianFunding.gazaFlashAppeal.percentFunded}% of required funding secured
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-zinc-400">Buildings Damaged</p>
                    <p className="text-xl font-bold text-white">80%</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-zinc-400">Lacking Shelter</p>
                    <p className="text-xl font-bold text-white">1M+</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-zinc-400">Displaced</p>
                    <p className="text-xl font-bold text-white">2.1M</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-zinc-400">Of Population</p>
                    <p className="text-xl font-bold text-white">48%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-xl h-full bg-gradient-to-br from-purple-900/50 to-zinc-900">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <Activity className="w-5 h-5 text-purple-400" />
                    </div>
                    <CardTitle className="text-lg">DRC Ebola Outbreak</CardTitle>
                  </div>
                  <Badge className="w-fit mt-2 bg-orange-500/20 text-orange-400 border-orange-500/30">
                    International Emergency
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Lab Confirmed</span>
                      <span className="text-2xl font-bold text-white">
                        {ebolaOutbreak.statistics.labConfirmedCases}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Suspected Cases</span>
                      <span className="text-2xl font-bold text-orange-400">
                        {ebolaOutbreak.statistics.suspectedCases}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Suspected Deaths</span>
                      <span className="text-2xl font-bold text-red-400">
                        {ebolaOutbreak.statistics.suspectedDeaths}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-purple-400" />
                      <span className="text-zinc-300">Spillover to Uganda (Kampala)</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-4">
                    Bundibugyo strain • One month detection gap
                  </p>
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
              <Card className="border-0 shadow-xl h-full bg-gradient-to-br from-amber-900/50 to-zinc-900">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-500/20 rounded-lg">
                      <Shield className="w-5 h-5 text-amber-400" />
                    </div>
                    <CardTitle className="text-lg">South Sudan</CardTitle>
                  </div>
                  <Badge className="w-fit mt-2 bg-amber-500/20 text-amber-400 border-amber-500/30">
                    Jonglei State
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Displaced Since Jan</span>
                      <span className="text-2xl font-bold text-white">
                        {conflictZones.southSudan.displacement.peopleDisplacedSinceJanuary.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Aid Teams Active</span>
                      <span className="text-2xl font-bold text-green-400">
                        {conflictZones.southSudan.humanitarianAccess.teamsOnGround}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Returned to Origin</span>
                      <span className="text-2xl font-bold text-blue-400">
                        {conflictZones.southSudan.returns.returnedToOriginAreasSinceJanuary.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-white/5 rounded-lg">
                    <p className="text-xs text-zinc-400">Civil war estimated deaths since 2018</p>
                    <p className="text-lg font-bold text-red-400">~10,000</p>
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
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-xl h-full bg-gradient-to-br from-cyan-900/50 to-zinc-900">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/20 rounded-lg">
                      <Users className="w-5 h-5 text-cyan-400" />
                    </div>
                    <CardTitle className="text-lg">Afghanistan</CardTitle>
                  </div>
                  <Badge className="w-fit mt-2 bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    Refugee Crisis
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Expected Returns (Apr-Dec)</span>
                      <span className="text-2xl font-bold text-white">
                        2.7M
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">Total Since Sep 2023</span>
                      <span className="text-2xl font-bold text-cyan-400">
                        5.9M
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-zinc-400">First 4 Months 2026</span>
                      <span className="text-2xl font-bold text-blue-400">
                        600K
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-white/5 rounded-lg">
                    <p className="text-xs text-zinc-400">Response Plan</p>
                    <p className="text-lg font-bold text-white">$529M</p>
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
            <Card className="border-0 shadow-xl bg-gradient-to-r from-emerald-900/50 to-zinc-900">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="p-4 bg-emerald-500/20 rounded-xl">
                    <Heart className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <p className="text-sm text-zinc-400 mb-1">US Humanitarian Support (Since Dec 2025)</p>
                    <p className="text-4xl font-bold text-emerald-400">
                      ${(humanitarianFunding.usAnnouncement.totalSupportSinceDecember2025 / 1e9).toFixed(1)}B
                    </p>
                    <p className="text-zinc-400 text-sm mt-1">
                      $1.8B announced this week alone • Enables 22M people to receive aid
                    </p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div className="px-4 py-3 bg-white/10 rounded-lg text-center">
                      <p className="text-zinc-400">Food Aid</p>
                      <p className="text-xl font-bold text-white">6M</p>
                    </div>
                    <div className="px-4 py-3 bg-white/10 rounded-lg text-center">
                      <p className="text-zinc-400">Safe Water</p>
                      <p className="text-xl font-bold text-white">10.4M</p>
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