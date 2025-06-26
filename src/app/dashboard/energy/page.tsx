"use client";

import React, { useState } from "react";
import {
  Zap,
  Battery,
  Wind,
  Sun,
  Info,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  BarChart3,
  PieChart,
  Settings as SettingsIcon,
} from "lucide-react";
import Link from "next/link";

// Sample energy sources data
const energySources = [
  {
    name: "Rede Elétrica",
    percentage: 48,
    usage: "2,340 kWh",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
    trend: "down",
    trendValue: "-3.2%",
  },
  {
    name: "Solar",
    percentage: 32,
    usage: "1,560 kWh",
    icon: Sun,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    trend: "up",
    trendValue: "+5.7%",
  },
  {
    name: "Baterias",
    percentage: 12,
    usage: "585 kWh",
    icon: Battery,
    color: "text-green-500",
    bgColor: "bg-green-50",
    trend: "up",
    trendValue: "+2.1%",
  },
  {
    name: "Eólica",
    percentage: 8,
    usage: "390 kWh",
    icon: Wind,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    trend: "up",
    trendValue: "+0.8%",
  },
];

// Sample energy consumers data
const energyConsumers = [
  {
    name: "Linha de Produção A",
    consumption: "1,210 kWh",
    percentage: 25,
    status: "normal",
    efficiency: "Alta",
  },
  {
    name: "Refrigeração Central",
    consumption: "920 kWh",
    percentage: 19,
    status: "alert",
    efficiency: "Média",
  },
  {
    name: "Iluminação",
    consumption: "450 kWh",
    percentage: 9,
    status: "normal",
    efficiency: "Alta",
  },
  {
    name: "Estações de Trabalho",
    consumption: "380 kWh",
    percentage: 8,
    status: "normal",
    efficiency: "Alta",
  },
  {
    name: "Ar Condicionado",
    consumption: "720 kWh",
    percentage: 15,
    status: "alert",
    efficiency: "Baixa",
  },
  {
    name: "Equipamentos Diversos",
    consumption: "1,195 kWh",
    percentage: 24,
    status: "normal",
    efficiency: "Média",
  },
];

// Sample automation rules
const automationRules = [
  {
    id: 1,
    name: "Redução de consumo em horário de ponta",
    description: "Reduzir automaticamente o uso de energia entre 18h e 21h",
    status: "active",
    lastRun: "Hoje, 18:00",
    nextRun: "Amanhã, 18:00",
    savingsEstimate: "~12%",
  },
  {
    id: 2,
    name: "Otimização de refrigeração",
    description: "Ajuste de temperatura baseado em dados externos",
    status: "active",
    lastRun: "Hoje, 14:30",
    nextRun: "Hoje, 18:30",
    savingsEstimate: "~8%",
  },
  {
    id: 3,
    name: "Desligamento de iluminação não essencial",
    description: "Desligar luzes automáticas em áreas sem detecção de presença",
    status: "active",
    lastRun: "Ontem, 22:00",
    nextRun: "Hoje, 22:00",
    savingsEstimate: "~5%",
  },
  {
    id: 4,
    name: "Modo econômico para equipamentos em standby",
    description: "Reduzir consumo de dispositivos inativos após 30 minutos",
    status: "paused",
    lastRun: "4 dias atrás",
    nextRun: "Pendente ativação",
    savingsEstimate: "~3%",
  },
];

export default function EnergyManagementPage() {
  const [activeTab, setActiveTab] = useState("fontes");
  const [isAutomationExpanded, setIsAutomationExpanded] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Gerenciamento de Energia
        </h2>
        <div className="mt-3 sm:mt-0 flex items-center space-x-3">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700">
            <Battery className="h-4 w-4 mr-1 text-green-500" />
            <span>Saúde do Sistema: 94%</span>
          </div>
          <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none">
            <SettingsIcon className="h-4 w-4 mr-1" />
            <span>Configurar</span>
          </button>
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Consumo Total
              </p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                4,875 kWh
              </h3>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-green-500 dark:text-green-400" />
                <span className="text-sm text-green-500 dark:text-green-400 ml-1">
                  +2.3% vs. mês anterior
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
              <Sun className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Energia Renovável
              </p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                52%
              </h3>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-green-500 dark:text-green-400" />
                <span className="text-sm text-green-500 dark:text-green-400 ml-1">
                  +8.6% vs. mês anterior
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
              <BarChart3 className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Eficiência Média
              </p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                78%
              </h3>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-green-500 dark:text-green-400" />
                <span className="text-sm text-green-500 dark:text-green-400 ml-1">
                  +3.1% vs. mês anterior
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <PieChart className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Custo Estimado
              </p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                R$ 3,250
              </h3>
              <div className="flex items-center mt-1">
                <TrendingDown className="h-4 w-4 text-green-500 dark:text-green-400" />
                <span className="text-sm text-green-500 dark:text-green-400 ml-1">
                  -5.8% vs. mês anterior
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab("fontes")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "fontes"
                  ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Fontes de Energia
            </button>
            <button
              onClick={() => setActiveTab("consumidores")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "consumidores"
                  ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Maiores Consumidores
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "fontes" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {energySources.map((source) => (
                  <div
                    key={source.name}
                    className="flex items-start p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                  >
                    <div
                      className={`p-3 rounded-lg ${source.bgColor} dark:bg-opacity-10`}
                    >
                      <source.icon className={`h-6 w-6 ${source.color}`} />
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {source.name}
                          </h4>
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                            <span>{source.usage}</span>
                            <span className="mx-2">•</span>
                            <span>{source.percentage}% do total</span>
                          </div>
                        </div>
                        <div
                          className={`flex items-center text-sm ${
                            source.trend === "up"
                              ? "text-green-500 dark:text-green-400"
                              : "text-red-500 dark:text-red-400"
                          }`}
                        >
                          {source.trend === "up" ? (
                            <TrendingUp className="h-4 w-4 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 mr-1" />
                          )}
                          <span>{source.trendValue}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                          <div
                            className={`h-2.5 rounded-full ${
                              source.name === "Rede Elétrica"
                                ? "bg-yellow-500"
                                : source.name === "Solar"
                                ? "bg-orange-500"
                                : source.name === "Baterias"
                                ? "bg-green-500"
                                : "bg-blue-500"
                            }`}
                            style={{ width: `${source.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Link
                  href="/dashboard/energy/details"
                  className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Ver detalhes completos</span>
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {activeTab === "consumidores" && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Consumidor
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Consumo
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      % do Total
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Eficiência
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {energyConsumers.map((consumer, idx) => (
                    <tr
                      key={consumer.name}
                      className={
                        idx % 2 === 0
                          ? "bg-white dark:bg-gray-800"
                          : "bg-gray-50 dark:bg-gray-800/50"
                      }
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                        {consumer.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                        {consumer.consumption}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                        {consumer.percentage}%
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            consumer.status === "normal"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                          }`}
                        >
                          {consumer.status === "normal" ? "Normal" : "Atenção"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            consumer.efficiency === "Alta"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                              : consumer.efficiency === "Média"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                              : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                          }`}
                        >
                          {consumer.efficiency}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Automation Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Automação de Energia
            </h3>
            <button
              onClick={() => setIsAutomationExpanded(!isAutomationExpanded)}
              className="inline-flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {isAutomationExpanded ? (
                <>
                  <span>Recolher</span>
                  <ChevronUp className="h-5 w-5 ml-1" />
                </>
              ) : (
                <>
                  <span>Expandir</span>
                  <ChevronDown className="h-5 w-5 ml-1" />
                </>
              )}
            </button>
          </div>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Regras ativas para otimização automática do consumo e eficiência
            energética
          </p>

          {isAutomationExpanded && (
            <div className="mt-4 space-y-4">
              {automationRules.map((rule) => (
                <div
                  key={rule.id}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center">
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {rule.name}
                        </h4>
                        <span
                          className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                            rule.status === "active"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {rule.status === "active" ? "Ativo" : "Pausado"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {rule.description}
                      </p>
                    </div>
                    <div className="flex flex-col items-end text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center">
                        <span className="font-medium text-green-600 dark:text-green-400">
                          {rule.savingsEstimate}
                        </span>
                        <Info className="ml-1 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex space-x-4">
                      <span>Última execução: {rule.lastRun}</span>
                      <span>Próxima execução: {rule.nextRun}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 dark:text-blue-400 hover:underline">
                        Editar
                      </button>
                      {rule.status === "active" ? (
                        <button className="text-amber-600 dark:text-amber-400 hover:underline">
                          Pausar
                        </button>
                      ) : (
                        <button className="text-green-600 dark:text-green-400 hover:underline">
                          Ativar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-center mt-4">
                <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <Zap className="h-4 w-4 mr-2" />
                  Adicionar Nova Regra
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
