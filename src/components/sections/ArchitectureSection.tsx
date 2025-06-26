"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  Database,
  Cpu,
  BarChart2,
  ArrowUpRight,
  Workflow,
  Layers,
} from "lucide-react";

export default function ArchitectureSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Architecture components with descriptions
  const architectureComponents = [
    {
      title: "Coleta de Dados em Tempo Real",
      description:
        "Infraestrutura escalável para aquisição de dados através de IoT, sensores inteligentes e APIs que alimentam nossos modelos.",
      icon: Database,
      delay: 0.1,
    },
    {
      title: "Processamento Distribuído",
      description:
        "Pipeline de processamento de alto throughput com Apache Kafka e Spark para tratamento de dados em tempo real e batch.",
      icon: Workflow,
      delay: 0.2,
    },
    {
      title: "Modelos de Deep Learning",
      description:
        "Redes neurais profundas especializadas em séries temporais energéticas, usando arquiteturas LSTM e Transformer.",
      icon: Brain,
      delay: 0.3,
    },
    {
      title: "Sistema de Previsão",
      description:
        "Previsão de demanda e anomalias com precisão de até 97%, ajustada às características específicas de cada operação.",
      icon: BarChart2,
      delay: 0.4,
    },
    {
      title: "Engenharia de Features",
      description:
        "Extração automatizada de características de dados energéticos e contextuais para aprimorar desempenho preditivo.",
      icon: Layers,
      delay: 0.5,
    },
    {
      title: "Computação de Edge",
      description:
        "Modelos otimizados para processamento local em dispositivos de borda para operação em tempo real e baixa latência.",
      icon: Cpu,
      delay: 0.6,
    },
  ];

  return (
    <section
      id="arquitetura"
      className="py-24 bg-gray-50 dark:bg-gray-900 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium text-sm mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            Nossa Tecnologia
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Arquitetura de{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Inteligência Artificial
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Nossa plataforma integra tecnologias de ponta para transformar dados
            energéticos em insights acionáveis e otimizações automáticas.
          </motion.p>
        </div>

        {/* Architecture Diagram */}
        <div ref={ref} className="mb-20">
          <motion.div
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 text-center">
                Arquitetura da Plataforma PowerAI
              </h3>

              <div className="relative">
                {/* Architecture Diagram SVG */}
                <svg
                  viewBox="0 0 800 400"
                  className="w-full h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Background Grid */}
                  <rect
                    width="800"
                    height="400"
                    fill="url(#grid-pattern)"
                    fillOpacity="0.3"
                  />

                  {/* Data Sources Layer */}
                  <rect
                    x="50"
                    y="50"
                    width="700"
                    height="60"
                    rx="8"
                    className="fill-blue-100 dark:fill-blue-900/30 stroke-blue-200 dark:stroke-blue-800"
                    strokeWidth="2"
                  />
                  <text
                    x="400"
                    y="85"
                    textAnchor="middle"
                    className="text-sm font-medium fill-blue-700 dark:fill-blue-300"
                  >
                    Fontes de Dados (Sensores, Medidores Inteligentes, SCADA,
                    APIs)
                  </text>

                  {/* Data Ingestion Layer */}
                  <rect
                    x="100"
                    y="130"
                    width="600"
                    height="60"
                    rx="8"
                    className="fill-teal-100 dark:fill-teal-900/30 stroke-teal-200 dark:stroke-teal-800"
                    strokeWidth="2"
                  />
                  <text
                    x="400"
                    y="165"
                    textAnchor="middle"
                    className="text-sm font-medium fill-teal-700 dark:fill-teal-300"
                  >
                    Ingestão e Processamento (Kafka, Spark, Storm)
                  </text>

                  {/* Data Lake */}
                  <rect
                    x="150"
                    y="210"
                    width="200"
                    height="60"
                    rx="8"
                    className="fill-purple-100 dark:fill-purple-900/30 stroke-purple-200 dark:stroke-purple-800"
                    strokeWidth="2"
                  />
                  <text
                    x="250"
                    y="245"
                    textAnchor="middle"
                    className="text-sm font-medium fill-purple-700 dark:fill-purple-300"
                  >
                    Data Lake
                  </text>

                  {/* ML Pipeline */}
                  <rect
                    x="450"
                    y="210"
                    width="200"
                    height="60"
                    rx="8"
                    className="fill-amber-100 dark:fill-amber-900/30 stroke-amber-200 dark:stroke-amber-800"
                    strokeWidth="2"
                  />
                  <text
                    x="550"
                    y="245"
                    textAnchor="middle"
                    className="text-sm font-medium fill-amber-700 dark:fill-amber-300"
                  >
                    ML Pipeline
                  </text>

                  {/* AI/ML Models */}
                  <rect
                    x="225"
                    y="290"
                    width="350"
                    height="60"
                    rx="8"
                    className="fill-purple-100 dark:fill-purple-900/30 stroke-purple-200 dark:stroke-purple-800"
                    strokeWidth="2"
                  />
                  <text
                    x="400"
                    y="325"
                    textAnchor="middle"
                    className="text-xs font-medium fill-purple-700 dark:fill-purple-300"
                  >
                    Modelos de IA (Previsão, Otimização, Detecção de Anomalias)
                  </text>

                  {/* Connecting Lines */}
                  <path
                    d="M400 110 L400 130"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  <path
                    d="M250 190 L250 210"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  <path
                    d="M550 190 L550 210"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  <path
                    d="M250 270 L300 290"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  <path
                    d="M550 270 L500 290"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />

                  {/* Icons */}
                  <circle cx="100" y="80" r="15" className="fill-blue-500" />
                  <circle cx="150" y="160" r="15" className="fill-teal-500" />
                  <circle cx="180" y="240" r="15" className="fill-purple-500" />
                  <circle cx="500" y="240" r="15" className="fill-amber-500" />
                  <circle cx="270" y="320" r="15" className="fill-purple-500" />

                  {/* Grid Pattern Definition */}
                  <defs>
                    <pattern
                      id="grid-pattern"
                      x="0"
                      y="0"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect width="20" height="20" className="fill-none" />
                      <path
                        d="M 20 0 L 0 0 0 20"
                        stroke="#e2e8f0"
                        strokeWidth="0.5"
                        fill="none"
                        className="dark:stroke-gray-700"
                      />
                    </pattern>
                  </defs>
                </svg>

                {/* Animation elements */}
                <motion.div
                  className="absolute w-4 h-4 rounded-full bg-blue-500"
                  animate={{
                    y: [50, 130, 210, 290],
                    x: [400, 400, 250, 400],
                    scale: [1, 0.8, 0.9, 1],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 4,
                    times: [0, 0.3, 0.6, 1],
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                />

                <motion.div
                  className="absolute w-4 h-4 rounded-full bg-teal-500"
                  animate={{
                    y: [50, 130, 210, 290],
                    x: [380, 380, 550, 400],
                    scale: [1, 0.8, 0.9, 1],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 4,
                    times: [0, 0.3, 0.6, 1],
                    repeat: Infinity,
                    repeatDelay: 1,
                    delay: 2,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architecture Components */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {architectureComponents.map((component, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: component.delay }}
            >
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <component.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {component.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {component.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Metrics */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Métricas Técnicas
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                97%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Precisão nos modelos de previsão
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                &lt;50ms
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Latência média de resposta
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                99.9%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Uptime da plataforma
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                5TB+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Dados processados diariamente
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="/dashboard"
            className="inline-flex items-center justify-center py-3 px-6 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white text-lg font-medium hover:shadow-lg hover:opacity-90 transition-all"
          >
            Explorar o Dashboard
            <ArrowUpRight size={20} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
}
