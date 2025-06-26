"use client";

import React, { useState } from "react";
import {
  Layers,
  Zap,
  BarChart2,
  AlertTriangle,
  Activity,
  RefreshCw,
  Filter,
  Download,
  Info,
  Calendar,
} from "lucide-react";
import Link from "next/link";

// Mock data for monitoring sections
const monitoringSections = [
  { id: "all", name: "Todos os Setores" },
  { id: "production", name: "Produção" },
  { id: "warehouse", name: "Armazém" },
  { id: "office", name: "Escritórios" },
  { id: "cooling", name: "Refrigeração" },
  { id: "lighting", name: "Iluminação" },
];

// Mock data for sensors
const sensors = [
  {
    id: 1,
    name: "Linha de Produção A",
    currentValue: 123.4,
    unit: "kWh",
    status: "normal",
    trend: "stable",
    lastUpdated: "2 min atrás",
    type: "production",
  },
  {
    id: 2,
    name: "Linha de Produção B",
    currentValue: 98.7,
    unit: "kWh",
    status: "normal",
    trend: "decreasing",
    lastUpdated: "1 min atrás",
    type: "production",
  },
  {
    id: 3,
    name: "Sistema HVAC Principal",
    currentValue: 45.2,
    unit: "kWh",
    status: "warning",
    trend: "increasing",
    lastUpdated: "Agora",
    type: "cooling",
  },
  {
    id: 4,
    name: "Empilhadeira Autônoma 1",
    currentValue: 15.8,
    unit: "kWh",
    status: "normal",
    trend: "stable",
    lastUpdated: "5 min atrás",
    type: "warehouse",
  },
  {
    id: 5,
    name: "Iluminação do Galpão B",
    currentValue: 17.3,
    unit: "kWh",
    status: "normal",
    trend: "stable",
    lastUpdated: "3 min atrás",
    type: "lighting",
  },
  {
    id: 6,
    name: "Escritório Administrativo",
    currentValue: 12.9,
    unit: "kWh",
    status: "normal",
    trend: "decreasing",
    lastUpdated: "6 min atrás",
    type: "office",
  },
  {
    id: 7,
    name: "Compressor Industrial 1",
    currentValue: 67.5,
    unit: "kWh",
    status: "normal",
    trend: "stable",
    lastUpdated: "4 min atrás",
    type: "production",
  },
  {
    id: 8,
    name: "Câmara Frigorífica A",
    currentValue: 38.2,
    unit: "kWh",
    status: "critical",
    trend: "increasing",
    lastUpdated: "1 min atrás",
    type: "cooling",
  },
];

// Status indicator component
const StatusIndicator = ({ status }: { status: string }) => {
  let color;
  switch (status) {
    case "normal":
      color = "bg-green-500";
      break;
    case "warning":
      color = "bg-amber-500";
      break;
    case "critical":
      color = "bg-red-500";
      break;
    default:
      color = "bg-gray-500";
  }

  return (
    <span className="flex items-center">
      <span className={`h-2.5 w-2.5 rounded-full ${color} mr-2`}></span>
      <span className="capitalize">{status}</span>
    </span>
  );
};

// Trend indicator component
const TrendIndicator = ({ trend }: { trend: string }) => {
  switch (trend) {
    case "increasing":
      return (
        <span className="inline-flex items-center text-red-600 dark:text-red-400">
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
          <span className="ml-1 text-xs">Em alta</span>
        </span>
      );
    case "decreasing":
      return (
        <span className="inline-flex items-center text-green-600 dark:text-green-400">
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6"
            />
          </svg>
          <span className="ml-1 text-xs">Em queda</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center text-gray-600 dark:text-gray-400">
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h14"
            />
          </svg>
          <span className="ml-1 text-xs">Estável</span>
        </span>
      );
  }
};

export default function MonitoringPage() {
  const [activeSection, setActiveSection] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter sensors based on active section and search term
  const filteredSensors = sensors.filter((sensor) => {
    const matchesSection =
      activeSection === "all" || sensor.type === activeSection;
    const matchesSearch = sensor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesSection && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Monitoramento em Tempo Real
        </h2>
        <div className="mt-3 sm:mt-0 flex items-center space-x-3">
          <button className="inline-flex items-center text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            <RefreshCw size={16} className="mr-1" />
            Atualizar
          </button>
          <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
          <button className="inline-flex items-center text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            <Calendar size={16} className="mr-1" />
            Hoje
          </button>
        </div>
      </div>

      {/* Overview data */}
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
                423.7 kWh
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600">
              <Activity size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Sensores Ativos
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                8 / 8
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/20 text-amber-600">
              <AlertTriangle size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Alertas
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                2
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/20 text-purple-600">
              <Layers size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Setores
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                5
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section selector */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row justify-between">
          <div className="flex flex-wrap gap-2 mb-4 sm:mb-0">
            {monitoringSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 text-sm font-medium rounded-full ${
                  activeSection === section.id
                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {section.name}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Buscar sensor..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none">
              <Filter size={16} className="mr-2" />
              Filtros
            </button>

            <button className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none">
              <Download size={16} className="mr-2" />
              Exportar
            </button>
          </div>
        </div>
      </div>

      {/* Sensors data grid */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900/50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Nome do Sensor
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Consumo Atual
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Tendência
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Atualizado
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredSensors.map((sensor) => (
                <tr
                  key={sensor.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {sensor.name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {sensor.currentValue} {sensor.unit}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      <StatusIndicator status={sensor.status} />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      <TrendIndicator trend={sensor.trend} />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {sensor.lastUpdated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                        <Info size={18} />
                      </button>
                      <Link
                        href={`/dashboard/monitoring/${sensor.id}`}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                      >
                        <BarChart2 size={18} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart placeholder */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Visão Geral - Monitoramento por Hora
          </h3>
          <div className="flex space-x-3">
            <button className="px-3 py-1 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full">
              24h
            </button>
            <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
              7 dias
            </button>
            <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
              30 dias
            </button>
          </div>
        </div>
        <div className="h-64 w-full bg-gradient-to-b from-blue-50 to-white dark:from-blue-900/10 dark:to-gray-800 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart2 className="h-10 w-10 mx-auto text-blue-500 dark:text-blue-400 mb-2" />
            <p className="text-gray-600 dark:text-gray-300">
              Visualização de tendências de consumo por hora
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Acompanhe padrões e identifique anomalias
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
