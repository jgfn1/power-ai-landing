"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Activity,
  Users,
  DollarSign,
  ArrowUpCircle,
  ArrowDownCircle,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";
import { dashboardService } from "@/lib/services/api";
import Cookies from "js-cookie";

interface DashboardData {
  metrics: {
    totalUsers: {
      value: number;
      previousValue: number;
      percentageChange: number;
    };
    revenue: {
      value: number;
      previousValue: number;
      percentageChange: number;
    };
    requests: {
      value: number;
      previousValue: number;
      percentageChange: number;
    };
    apiUsage: {
      value: number;
      previousValue: number;
      percentageChange: number;
    };
  };
  activities: Array<{
    _id: string;
    type: string;
    title: string;
    description: string;
    createdAt: string;
    user?: {
      name: string;
      email: string;
    };
  }>;
  apiUsage: Array<{
    service: string;
    count: number;
    percentage: number;
  }>;
}

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!isAuthenticated) return;

      try {
        const token = Cookies.get("token");

        if (!token) {
          setError("Token não encontrado");
          setIsLoading(false);
          return;
        }

        const data = await dashboardService.getDashboardData(token);
        setDashboardData(data);
      } catch (error) {
        console.error("Erro ao buscar dados do dashboard:", error);
        setError("Erro ao carregar dados do dashboard");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 p-4 rounded-md">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // If no data is available, use fallback data
  const metrics = dashboardData?.metrics || {
    totalUsers: { value: 2853, previousValue: 2536, percentageChange: 12.5 },
    revenue: { value: 45231.89, previousValue: 42194.4, percentageChange: 7.2 },
    requests: { value: 124592, previousValue: 104349, percentageChange: 19.4 },
    apiUsage: { value: 82, previousValue: 78, percentageChange: 5.2 },
  };

  const activities = dashboardData?.activities || [];
  const apiUsageData = dashboardData?.apiUsage || [
    { service: "OpenAI", count: 450, percentage: 45 },
    { service: "Claude", count: 280, percentage: 28 },
    { service: "Gemini", count: 150, percentage: 15 },
    { service: "Others", count: 120, percentage: 12 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight dark:text-white">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Bem-vindo ao seu painel de controle Power AI
          {user ? `, ${user.name}` : ""}.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Usuários Totais
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.totalUsers.value.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              <span
                className={
                  metrics.totalUsers.percentageChange >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {metrics.totalUsers.percentageChange >= 0 ? "+" : ""}
                {metrics.totalUsers.percentageChange.toFixed(1)}%
              </span>{" "}
              desde o último mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R${" "}
              {metrics.revenue.value.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              <span
                className={
                  metrics.revenue.percentageChange >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {metrics.revenue.percentageChange >= 0 ? "+" : ""}
                {metrics.revenue.percentageChange.toFixed(1)}%
              </span>{" "}
              desde o último mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Requisições</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.requests.value.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              <span
                className={
                  metrics.requests.percentageChange >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {metrics.requests.percentageChange >= 0 ? "+" : ""}
                {metrics.requests.percentageChange.toFixed(1)}%
              </span>{" "}
              desde o último mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Consumo de API
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.apiUsage.value}%</div>
            <p className="text-xs text-muted-foreground">
              <span
                className={
                  metrics.apiUsage.percentageChange >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {metrics.apiUsage.percentageChange >= 0 ? "+" : ""}
                {metrics.apiUsage.percentageChange.toFixed(1)}%
              </span>{" "}
              desde o último mês
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
            <CardDescription>
              Visualize os últimos eventos registrados no sistema.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.length > 0 ? (
                activities.map((activity) => (
                  <div
                    key={activity._id}
                    className="flex items-start gap-4 rounded-lg border p-3"
                  >
                    {activity.type === "newRequest" ? (
                      <ArrowUpCircle className="mt-1 h-5 w-5 text-green-500" />
                    ) : (
                      <ArrowDownCircle className="mt-1 h-5 w-5 text-red-500" />
                    )}
                    <div className="grid gap-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.createdAt).toLocaleString("pt-BR")}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  Nenhuma atividade recente para exibir
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <button className="text-sm text-blue-500 hover:underline">
              Ver todas atividades
            </button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Uso de APIs</CardTitle>
            <CardDescription>
              Distribuição de chamadas por serviço.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {apiUsageData.map((service) => (
                <div key={service.service} className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{service.service}</p>
                    <p className="text-sm text-muted-foreground">
                      {service.percentage}%
                    </p>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      className="h-full bg-blue-500"
                      style={{ width: `${service.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <button className="text-sm text-blue-500 hover:underline">
              Ver relatório detalhado
            </button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
