"use client";

import React, { useState } from "react";
import {
  Zap,
  BarChart2,
  Calendar,
  Download,
  ChevronDown,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Clock,
  BarChart,
  PieChart,
  History,
} from "lucide-react";
import Link from "next/link";

// Time period options
const timePeriods = [
  { id: "day", name: "Hoje" },
  { id: "week", name: "Esta Semana" },
  { id: "month", name: "Este Mês" },
  { id: "quarter", name: "Este Trimestre" },
  { id: "year", name: "Este Ano" },
];

// Consumption breakdowns
const consumptionBreakdown = [
  {
    id: 1,
    name: "Produção",
    value: 235.7,
    percentage: 48,
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "HVAC/Refrigeração",
    value: 98.5,
    percentage: 20,
    color: "bg-teal-500",
  },
  {
    id: 3,
    name: "Iluminação",
    value: 63.2,
    percentage: 13,
    color: "bg-amber-500",
  },
  {
    id: 4,
    name: "Escritórios",
    value: 58.9,
    percentage: 12,
    color: "bg-purple-500",
  },
  { id: 5, name: "Outros", value: 34.4, percentage: 7, color: "bg-gray-500" },
];

// Peak consumption times
const peakConsumptionTimes = [
  { time: "9-10h", value: 43.2, isHighTariff: true },
  { time: "10-11h", value: 45.8, isHighTariff: true },
  { time: "11-12h", value: 52.1, isHighTariff: true },
  { time: "12-13h", value: 47.6, isHighTariff: true },
  { time: "13-14h", value: 46.3, isHighTariff: true },
  { time: "14-15h", value: 58.9, isHighTariff: true, isPeak: true },
  { time: "15-16h", value: 53.4, isHighTariff: true },
  { time: "16-17h", value: 48.7, isHighTariff: true },
  { time: "17-18h", value: 43.2, isHighTariff: true },
  { time: "18-19h", value: 38.9, isHighTariff: false },
  { time: "19-20h", value: 32.1, isHighTariff: false },
  { time: "20-21h", value: 28.7, isHighTariff: false },
];

// Optimization suggestions
const optimizationSuggestions = [
  {
    id: 1,
    title: "Ajuste de horários de produção",
    description:
      "Desloque 30% das operações de produção de alto consumo para períodos fora de ponta para economizar até R$2.350/mês.",
    impact: "high",
    savings: "R$2.350/mês",
    implementation: "Média",
    category: "scheduling",
  },
  {
    id: 2,
    title: "Otimização de sistema HVAC",
    description:
      "Ajuste de 2ºC na temperatura dos ambientes refrigerados pode reduzir o consumo em até 12% sem impacto operacional.",
    impact: "medium",
    savings: "R$980/mês",
    implementation: "Fácil",
    category: "settings",
  },
  {
    id: 3,
    title: "Modernização da iluminação",
    description:
      "Substituição das lâmpadas restantes por LED de alta eficiência e sensores de presença em áreas de baixo fluxo.",
    impact: "medium",
    savings: "R$750/mês",
    implementation: "Moderada",
    category: "hardware",
  },
  {
    id: 4,
    title: "Manutenção preventiva de compressores",
    description:
      "Os compressores da linha 3 mostram sinais de ineficiência. Manutenção preventiva pode evitar perdas energéticas.",
    impact: "high",
    savings: "R$1.200/mês",
    implementation: "Moderada",
    category: "maintenance",
  },
];

export default function ConsumptionPage() {
  const [timePeriod, setTimePeriod] = useState("week");
  const [showTimeSelector, setShowTimeSelector] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Análise de Consumo
        </h2>
        <div className="mt-3 sm:mt-0 flex items-center space-x-3">
          <div className="relative">
            <button
              className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none"
              onClick={() => setShowTimeSelector(!showTimeSelector)}
            >
              <Calendar size={16} className="mr-2" />
              {timePeriods.find((period) => period.id === timePeriod)?.name}
              <ChevronDown size={16} className="ml-2" />
            </button>

            {showTimeSelector && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10 border border-gray-200 dark:border-gray-700">
                <ul className="py-1">
                  {timePeriods.map((period) => (
                    <li key={period.id}>
                      <button
                        className={`block w-full text-left px-4 py-2 text-sm ${
                          timePeriod === period.id
                            ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        }`}
                        onClick={() => {
                          setTimePeriod(period.id);
                          setShowTimeSelector(false);
                        }}
                      >
                        {period.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none">
            <Download size={16} className="mr-2" />
            Exportar
          </button>
        </div>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600">
              <Zap size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Consumo Total
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                2.456 kWh
              </div>
              <div className="mt-1 flex items-baseline text-sm font-medium text-green-600 dark:text-green-400">
                <TrendingDown className="self-center flex-shrink-0 h-4 w-4" />
                <span className="ml-1">-5.2% vs período anterior</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600">
              <BarChart size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Pico de Demanda
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                58.9 kWh/h
              </div>
              <div className="mt-1 flex items-baseline text-sm font-medium text-red-600 dark:text-red-400">
                <TrendingUp className="self-center flex-shrink-0 h-4 w-4" />
                <span className="ml-1">+3.1% vs período anterior</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/20 text-amber-600">
              <History size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Consumo Médio
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                42.3 kWh/h
              </div>
              <div className="mt-1 flex items-baseline text-sm font-medium text-green-600 dark:text-green-400">
                <TrendingDown className="self-center flex-shrink-0 h-4 w-4" />
                <span className="ml-1">-2.8% vs período anterior</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-teal-100 dark:bg-teal-900/20 text-teal-600">
              <BarChart2 size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Custo Estimado
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                R$ 3.897
              </div>
              <div className="mt-1 flex items-baseline text-sm font-medium text-green-600 dark:text-green-400">
                <TrendingDown className="self-center flex-shrink-0 h-4 w-4" />
                <span className="ml-1">-3.5% vs período anterior</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consumption trends and breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Consumption trend chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Tendência de Consumo
            </h3>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Clock className="mr-1 h-4 w-4" />
              Atualizado há 5 min
            </div>
          </div>
          <div className="h-80 w-full bg-gradient-to-b from-blue-50 to-white dark:from-blue-900/10 dark:to-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart2 className="h-10 w-10 mx-auto text-blue-500 dark:text-blue-400 mb-2" />
              <p className="text-gray-600 dark:text-gray-300">
                Gráfico de tendência de consumo energético
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Visualização por hora/dia de consumo em kWh
              </p>
            </div>
          </div>
        </div>

        {/* Consumption breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
            Consumo por Setor
          </h3>
          <div className="relative h-60 w-60 mx-auto mb-6">
            <div className="h-full w-full rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <PieChart className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
          </div>
          <div className="space-y-4">
            {consumptionBreakdown.map((item) => (
              <div key={item.id}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center">
                    <div
                      className={`h-3 w-3 rounded-full ${item.color} mr-2`}
                    ></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.name}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {item.percentage}%
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Peak consumption times */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
          Consumo por Horário (kWh/hora)
        </h3>

        <div className="relative">
          <div className="border-b border-gray-200 dark:border-gray-700 py-2">
            <div className="flex">
              {peakConsumptionTimes.map((item, i) => (
                <div key={i} className="flex-1 text-center">
                  <div
                    className={`mx-1 h-32 relative flex flex-col items-center justify-end rounded-t-md ${
                      item.isPeak
                        ? "bg-red-100 dark:bg-red-900/20"
                        : item.isHighTariff
                        ? "bg-amber-100 dark:bg-amber-900/20"
                        : "bg-green-100 dark:bg-green-900/20"
                    }`}
                  >
                    <div
                      className={`w-full rounded-t-md ${
                        item.isPeak
                          ? "bg-red-500"
                          : item.isHighTariff
                          ? "bg-amber-500"
                          : "bg-green-500"
                      }`}
                      style={{ height: `${(item.value / 60) * 100}%` }}
                    ></div>
                    {item.isPeak && (
                      <span className="absolute top-2 left-0 right-0 text-xs font-medium text-red-700 dark:text-red-400">
                        Pico
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-amber-500 rounded-full mr-1"></span>
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Tarifa Alta
              </span>
            </div>
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-1"></span>
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Tarifa Baixa
              </span>
            </div>
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-1"></span>
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Pico de Consumo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Optimization suggestions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
          Sugestões de Otimização
        </h3>

        <div className="space-y-4">
          {optimizationSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-gray-100 dark:border-gray-700 p-4"
            >
              <div className="flex items-start">
                <div className="flex-grow">
                  <h4 className="text-md font-medium text-gray-900 dark:text-white">
                    {suggestion.title}
                  </h4>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                    {suggestion.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400">
                      Economia: {suggestion.savings}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        suggestion.impact === "high"
                          ? "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400"
                          : "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400"
                      }`}
                    >
                      Impacto: {suggestion.impact === "high" ? "Alto" : "Médio"}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-400">
                      Implementação: {suggestion.implementation}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/dashboard/suggestions/${suggestion.id}`}
                  className="flex-shrink-0 ml-4 mt-1 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                >
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/dashboard/suggestions"
            className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
          >
            Ver todas as sugestões
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
