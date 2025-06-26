"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BarChart3, Zap, Radio } from "lucide-react";
import { useDemoModal } from "@/lib/context/DemoContext";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  TooltipProps,
} from "recharts";

// Define data point interface
interface DataPoint {
  name: string;
  consumption: number;
  prediction: number;
  baseline: number;
}

// Sample energy consumption data
const energyData: DataPoint[] = [
  { name: "Jan", consumption: 240, prediction: 280, baseline: 300 },
  { name: "Fev", consumption: 220, prediction: 250, baseline: 300 },
  { name: "Mar", consumption: 260, prediction: 290, baseline: 300 },
  { name: "Abr", consumption: 310, prediction: 300, baseline: 300 },
  { name: "Mai", consumption: 280, prediction: 270, baseline: 300 },
  { name: "Jun", consumption: 230, prediction: 250, baseline: 300 },
  { name: "Jul", consumption: 210, prediction: 230, baseline: 300 },
];

// Custom tooltip for the chart with proper typing
const CustomTooltip = ({
  active,
  payload,
  label,
}: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 shadow-md rounded-lg border border-gray-200 dark:border-gray-700">
        <p className="font-medium text-gray-700 dark:text-gray-300">{`${label}`}</p>
        <p className="text-blue-600 dark:text-blue-400">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
          {`Consumo: ${payload[0].value} kWh`}
        </p>
        <p className="text-teal-600 dark:text-teal-400">
          <span className="inline-block w-3 h-3 bg-teal-500 rounded-full mr-2"></span>
          {`Previsão: ${payload[1].value} kWh`}
        </p>
        <p className="text-gray-500 dark:text-gray-400">
          <span className="inline-block w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full mr-2"></span>
          {`Linha Base: ${payload[2].value} kWh`}
        </p>
      </div>
    );
  }
  return null;
};

export default function HeroSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="inicio" className="relative pt-32 pb-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium text-sm mb-6">
                Inovação em IA para Energia
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                Revolucionando
              </span>{" "}
              o Setor Elétrico com Inteligência Artificial
            </motion.h1>

            <motion.p
              className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Soluções avançadas de IA que transformam a operação, manutenção e
              otimização de sistemas de energia, aumentando a eficiência,
              reduzindo custos e melhorando a confiabilidade da rede elétrica
              brasileira.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button
                onClick={openDemoModal}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white font-medium hover:shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                Agendar Demo <ArrowRight size={18} />
              </button>
              <Link
                href="#solucoes"
                className="px-6 py-3 rounded-full border border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center justify-center gap-2"
              >
                Nossas Soluções <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Zap className="text-blue-600 dark:text-blue-500" size={20} />
                <span>+30% de Eficiência Energética</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <BarChart3
                  className="text-blue-600 dark:text-blue-500"
                  size={20}
                />
                <span>-25% em Custos Operacionais</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Radio className="text-blue-600 dark:text-blue-500" size={20} />
                <span>99.9% de Confiabilidade</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image/Animation - replaced with real chart */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div className="p-4 h-full flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    Monitoramento Inteligente de Energia
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Reduza o consumo com IA preditiva e análise em tempo real
                  </p>

                  <div className="flex-grow">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={energyData}
                        margin={{
                          top: 10,
                          right: 10,
                          left: 0,
                          bottom: 10,
                        }}
                      >
                        <defs>
                          <linearGradient
                            id="colorConsumption"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#3B82F6"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="#3B82F6"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                          <linearGradient
                            id="colorPrediction"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#14B8A6"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="#14B8A6"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 12 }}
                          stroke="#9ca3af"
                        />
                        <YAxis
                          tick={{ fontSize: 12 }}
                          stroke="#9ca3af"
                          tickFormatter={(value) => `${value} kWh`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="consumption"
                          name="Consumo"
                          stroke="#3B82F6"
                          fillOpacity={1}
                          fill="url(#colorConsumption)"
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="prediction"
                          name="Previsão"
                          stroke="#14B8A6"
                          fillOpacity={1}
                          fill="url(#colorPrediction)"
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="baseline"
                          name="Linha Base"
                          stroke="#9ca3af"
                          strokeDasharray="5 5"
                          fillOpacity={0}
                          strokeWidth={1}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-4 text-center">
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Ver Dashboard Completo{" "}
                      <ArrowRight size={14} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute top-4 left-4 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg z-10"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 2,
                }}
              >
                <BarChart3 className="text-blue-600" size={24} />
              </motion.div>

              <motion.div
                className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg z-10"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 2,
                  delay: 0.5,
                }}
              >
                <Zap className="text-teal-500" size={24} />
              </motion.div>

              <motion.div
                className="absolute top-1/2 right-0 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg z-10"
                animate={{
                  x: [0, -8, 0],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 2,
                  delay: 1,
                }}
              >
                <Radio className="text-purple-500" size={24} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
