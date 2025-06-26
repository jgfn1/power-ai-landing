"use client";

import React from "react";
import Link from "next/link";
import {
  Zap,
  TrendingUp,
  TrendingDown,
  DollarSign,
  AlertTriangle,
  BarChart3,
  Clock,
  LogIn,
} from "lucide-react";

// Dummy data for preview dashboard
const stats = [
  {
    name: "Consumo Total",
    value: "1,892 kWh",
    change: "+5.2%",
    changeType: "increase",
    icon: Zap,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    name: "Custo Previsto",
    value: "R$ 2,450",
    change: "+3.1%",
    changeType: "increase",
    icon: DollarSign,
    iconColor: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    name: "Eficiência",
    value: "85.7%",
    change: "+1.2%",
    changeType: "increase",
    icon: TrendingUp,
    iconColor: "text-teal-500",
    bgColor: "bg-teal-50",
  },
  {
    name: "Alertas Ativos",
    value: "2",
    change: "-1",
    changeType: "decrease",
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    bgColor: "bg-amber-50",
  },
];

export default function DashboardPreviewPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      {/* Preview banner */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-teal-500 text-white py-2 px-4 text-center">
        <p className="text-sm sm:text-base">
          Esta é uma versão de demonstração limitada.
          <Link href="/login" className="ml-2 font-medium underline">
            Faça login para acessar todas as funcionalidades
          </Link>
        </p>
      </div>

      <div className="pt-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Dashboard de Demonstração
          </h2>
          <div className="mt-3 sm:mt-0 flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Clock className="mr-1 h-4 w-4" />
            Última atualização: hoje às 12:30
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="bg-white dark:bg-gray-800 overflow-hidden rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div
                    className={`shrink-0 ${stat.bgColor} dark:bg-opacity-10 rounded-lg p-3`}
                  >
                    <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                        {stat.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-lg font-semibold text-gray-900 dark:text-white">
                          {stat.value}
                        </div>
                        <div
                          className={`ml-2 flex items-baseline text-sm font-medium ${
                            stat.changeType === "increase"
                              ? "text-green-600 dark:text-green-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          {stat.changeType === "increase" ? (
                            <TrendingUp className="self-center h-4 w-4 text-green-500 dark:text-green-400" />
                          ) : (
                            <TrendingDown className="self-center h-4 w-4 text-red-500 dark:text-red-400" />
                          )}
                          <span className="ml-1">{stat.change}</span>
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart placeholder */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Consumo de Energia (kWh)
            </h3>
            <div className="flex space-x-3">
              <button className="px-3 py-1 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full">
                Diário
              </button>
              <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                Semanal
              </button>
              <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                Mensal
              </button>
            </div>
          </div>
          <div className="h-64 w-full bg-gradient-to-b from-blue-50 to-white dark:from-blue-900/10 dark:to-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-10 w-10 mx-auto text-blue-500 dark:text-blue-400 mb-2" />
              <p className="text-gray-600 dark:text-gray-300">
                Versão de demonstração limitada
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Faça login para acessar dados em tempo real
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center justify-center p-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4 text-center">
            Acesse o dashboard completo
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-center max-w-2xl mb-6">
            Faça login para ter acesso a todos os recursos, incluindo análises
            detalhadas, relatórios personalizados e recomendações de eficiência
            energética em tempo real.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-teal-500 hover:opacity-90"
          >
            <LogIn className="mr-2 h-5 w-5" />
            Fazer Login
          </Link>
        </div>
      </div>
    </div>
  );
}
