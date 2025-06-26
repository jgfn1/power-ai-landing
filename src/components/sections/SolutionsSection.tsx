"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BarChart2,
  Gauge,
  Shield,
  Zap,
  Radio,
  ArrowRight,
  Calculator,
} from "lucide-react";
import { useInView } from "react-intersection-observer";
import React, { useState } from "react";
import { useDemoModal } from "@/lib/context/DemoContext";

// Solution card type
type SolutionProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
  color: string;
  delay: number;
  isInteractive?: boolean;
};

// Regular Solution card component
const SolutionCard = ({
  title,
  description,
  icon,
  benefits,
  color,
  delay,
  isInteractive = false,
}: SolutionProps) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  if (isInteractive && title === "EnergyOptimizer") {
    return <EnergyOptimizerCard title={title} color={color} delay={delay} />;
  }

  return (
    <motion.div
      ref={ref}
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all hover:shadow-2xl hover:-translate-y-1`}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className={`h-2 ${color}`}></div>
      <div className="p-6 sm:p-8">
        <div className="mb-6">{icon}</div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{description}</p>

        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Benefícios:
        </h4>
        <ul className="space-y-2 mb-6">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-start">
              <span
                className={`inline-block rounded-full p-1 mr-2 mt-0.5 ${color
                  .replace("bg-", "bg-")
                  .replace("500", "100")} ${color.replace("bg-", "text-")}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {benefit}
              </span>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className={`inline-flex items-center text-sm font-medium ${color.replace(
            "bg-",
            "text-"
          )} hover:underline`}
        >
          Saiba mais <ArrowRight size={16} className="ml-1" />
        </a>
      </div>
    </motion.div>
  );
};

// Interactive Energy Optimizer Card with Calculator
const EnergyOptimizerCard = ({
  title,
  color,
  delay,
}: {
  title: string;
  color: string;
  delay: number;
}) => {
  const [currentConsumption, setCurrentConsumption] = useState(1000);
  const [optimizationLevel, setOptimizationLevel] = useState(20);
  const [energyPrice, setEnergyPrice] = useState(0.8);
  const { openDemoModal } = useDemoModal();

  const monthlyConsumption = currentConsumption;
  const optimizedConsumption =
    currentConsumption * (1 - optimizationLevel / 100);
  const monthlySavings =
    (monthlyConsumption - optimizedConsumption) * energyPrice;
  const annualSavings = monthlySavings * 12;

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all hover:shadow-2xl hover:-translate-y-1`}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className={`h-2 ${color}`}></div>
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex">
          <Zap size={42} className="text-amber-500" />
          <Calculator size={28} className="text-amber-500 ml-2" />
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Calcule quanto sua empresa pode economizar com nossa solução de
          otimização de energia baseada em IA.
        </p>

        <div className="space-y-4 mb-6 bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Consumo mensal atual (kWh)
            </label>
            <input
              type="range"
              min="500"
              max="10000"
              step="100"
              value={currentConsumption}
              onChange={(e) => setCurrentConsumption(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                500 kWh
              </span>
              <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
                {currentConsumption} kWh
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                10000 kWh
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Nível de otimização esperado (%)
            </label>
            <input
              type="range"
              min="5"
              max="40"
              step="1"
              value={optimizationLevel}
              onChange={(e) => setOptimizationLevel(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                5%
              </span>
              <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
                {optimizationLevel}%
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                40%
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Preço do kWh (R$)
            </label>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.01"
              value={energyPrice}
              onChange={(e) => setEnergyPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                R$ 0,50
              </span>
              <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
                R$ {energyPrice.toFixed(2)}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                R$ 1,50
              </span>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4 mb-6">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Resultados Estimados:
          </h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Consumo Atual
              </p>
              <p className="text-lg font-semibold text-gray-800 dark:text-white">
                {monthlyConsumption} kWh
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Consumo Otimizado
              </p>
              <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                {optimizedConsumption.toFixed(0)} kWh
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Economia Mensal
              </p>
              <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                R$ {monthlySavings.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Economia Anual
              </p>
              <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                R$ {annualSavings.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <a
            href="/dashboard"
            className={`inline-flex items-center text-sm font-medium text-amber-600 hover:underline`}
          >
            Simular no Dashboard <ArrowRight size={16} className="ml-1" />
          </a>

          <button
            onClick={openDemoModal}
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-full"
          >
            Agendar Demo
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function SolutionsSection() {
  // Solutions data
  const solutions = [
    {
      title: "GridMonitor AI",
      description:
        "Monitoramento em tempo real da rede elétrica com detecção proativa de falhas e anomalias através de sensores IoT e algoritmos de aprendizado profundo.",
      icon: <Radio size={42} className="text-blue-500" />,
      benefits: [
        "Redução de 75% no tempo de detecção de falhas",
        "Prevenção de interrupções não planejadas",
        "Aumento da vida útil dos ativos",
        "Melhor distribuição de recursos de manutenção",
      ],
      color: "bg-blue-500",
      delay: 0,
    },
    {
      title: "PowerPredict",
      description:
        "Previsão precisa de demanda e geração de energia utilizando modelos avançados de machine learning e análise de séries temporais.",
      icon: <BarChart2 size={42} className="text-purple-500" />,
      benefits: [
        "Previsões com 97% de precisão",
        "Otimização do despacho de energia",
        "Minimização de custos operacionais",
        "Integração eficiente de fontes renováveis",
      ],
      color: "bg-purple-500",
      delay: 0.1,
    },
    {
      title: "SmartGrid Optimizer",
      description:
        "Otimização inteligente da distribuição de energia com balanceamento de carga dinâmico e redução de perdas na transmissão.",
      icon: <Gauge size={42} className="text-teal-500" />,
      benefits: [
        "Redução de perdas técnicas em até 18%",
        "Balanceamento dinâmico da rede",
        "Integração com sistemas SCADA existentes",
        "Resposta automática a variações de carga",
      ],
      color: "bg-teal-500",
      delay: 0.2,
    },
    {
      title: "CyberShield Energy",
      description:
        "Proteção avançada contra ataques cibernéticos em infraestruturas críticas de energia com detecção de ameaças em tempo real.",
      icon: <Shield size={42} className="text-red-500" />,
      benefits: [
        "Identificação proativa de vulnerabilidades",
        "Proteção contra ataques zero-day",
        "Conformidade com normas ISO 27001",
        "Integração com sistemas legados",
      ],
      color: "bg-red-500",
      delay: 0.3,
    },
    {
      title: "EnergyOptimizer",
      description:
        "Otimização do consumo energético industrial com recomendações personalizadas e controle automatizado para eficiência máxima.",
      icon: <Zap size={42} className="text-amber-500" />,
      benefits: [
        "Economia média de 32% em custos de energia",
        "Redução da pegada de carbono",
        "Monitoramento em tempo real de KPIs",
        "Integração com sistemas de automação industrial",
      ],
      color: "bg-amber-500",
      delay: 0.4,
      isInteractive: true,
    },
    {
      title: "MaintenanceAI",
      description:
        "Manutenção preditiva de ativos de geração e transmissão com alertas inteligentes e recomendações de intervenção baseadas em IA.",
      icon: <Activity size={42} className="text-green-500" />,
      benefits: [
        "Redução de 65% em falhas não planejadas",
        "Otimização dos ciclos de manutenção",
        "Prolongamento da vida útil dos equipamentos",
        "Priorização inteligente de intervenções",
      ],
      color: "bg-green-500",
      delay: 0.5,
    },
  ];

  const { openDemoModal } = useDemoModal();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="solucoes" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" ref={ref}>
          <motion.span
            className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium text-sm mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            Nossas Soluções
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Plataforma Completa de{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              IA para Energia
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Combinando inteligência artificial avançada, análise de dados em
            tempo real e décadas de experiência no setor elétrico brasileiro.
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <SolutionCard key={index} {...solution} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={openDemoModal}
            className="inline-flex items-center justify-center py-3 px-6 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white text-lg font-medium hover:shadow-lg hover:opacity-90 transition-all"
          >
            Quero conhecer mais soluções{" "}
            <ArrowRight size={20} className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
}
