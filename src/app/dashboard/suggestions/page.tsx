"use client";

import React, { useState } from "react";
import {
  BarChart2,
  Filter,
  Search,
  ArrowRight,
  Lightbulb,
  Clock,
  Settings,
  Zap,
  DollarSign,
  BarChart,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";

// Categories for filtering
const categories = [
  { id: "all", name: "Todas" },
  { id: "scheduling", name: "Agendamento" },
  { id: "settings", name: "Configurações" },
  { id: "hardware", name: "Hardware" },
  { id: "maintenance", name: "Manutenção" },
];

// Implementation difficulty
const difficulties = [
  { id: "all", name: "Todas" },
  { id: "easy", name: "Fácil" },
  { id: "moderate", name: "Moderada" },
  { id: "complex", name: "Complexa" },
];

// Impact levels
const impacts = [
  { id: "all", name: "Todos" },
  { id: "high", name: "Alto" },
  { id: "medium", name: "Médio" },
  { id: "low", name: "Baixo" },
];

// Define types for suggestion objects
type SuggestionCategory =
  | "scheduling"
  | "settings"
  | "hardware"
  | "maintenance";
type ImpactLevel = "high" | "medium" | "low";
type ImplementationDifficulty = "easy" | "moderate" | "complex";

interface Suggestion {
  id: number;
  title: string;
  description: string;
  detailedDescription: string;
  implementation: string[];
  impact: ImpactLevel;
  savings: string;
  paybackTime: string;
  implementationDifficulty: ImplementationDifficulty;
  category: SuggestionCategory;
  ROI: string;
  icon: React.ElementType;
  sectors: string[];
  potentialIssues: string;
  estimatedTimeToImplement: string;
}

// Detailed optimization suggestions
const optimizationSuggestions: Suggestion[] = [
  {
    id: 1,
    title: "Ajuste de horários de produção",
    description:
      "Desloque 30% das operações de produção de alto consumo para períodos fora de ponta para economizar até R$2.350/mês.",
    detailedDescription:
      "A análise de consumo indica que os processos de extrusão e moldagem são responsáveis por aproximadamente 30% do consumo total durante o horário de ponta (14h-17h). Deslocando esses processos para o período noturno (22h-05h), é possível reduzir significativamente os custos com energia devido à tarifa diferenciada.",
    implementation: [
      "Reprogramar turnos de produção para processos específicos",
      "Ajustar ciclos de refrigeração para compensar o aumento de atividade noturna",
      "Implementar monitoramento específico para avaliar resultados",
    ],
    impact: "high",
    savings: "R$2.350/mês",
    paybackTime: "Imediato",
    implementationDifficulty: "moderate",
    category: "scheduling",
    ROI: "100%",
    icon: Clock,
    sectors: ["Produção", "Logística"],
    potentialIssues: "Pode requerer ajustes nos turnos de trabalho e logística",
    estimatedTimeToImplement: "2-3 semanas",
  },
  {
    id: 2,
    title: "Otimização de sistema HVAC",
    description:
      "Ajuste de 2ºC na temperatura dos ambientes refrigerados pode reduzir o consumo em até 12% sem impacto operacional.",
    detailedDescription:
      "Os sistemas HVAC da planta estão configurados para manter temperatura média de 20°C nos ambientes administrativos e 18°C em áreas de produção que não têm requisitos específicos. Ajustando para 22°C e 20°C respectivamente, a economia de energia pode chegar a 12% nestes sistemas sem comprometer o conforto ou requisitos operacionais.",
    implementation: [
      "Reprogramar termostatos em áreas não críticas",
      "Ajustar configurações de automação do sistema BMS",
      "Implementar zonas de temperatura diferenciadas por necessidade operacional",
    ],
    impact: "medium",
    savings: "R$980/mês",
    paybackTime: "Imediato",
    implementationDifficulty: "easy",
    category: "settings",
    ROI: "100%",
    icon: Settings,
    sectors: ["Geral", "Administrativo"],
    potentialIssues:
      "Possível resistência inicial dos colaboradores à mudança de temperatura",
    estimatedTimeToImplement: "1 semana",
  },
  {
    id: 3,
    title: "Modernização da iluminação",
    description:
      "Substituição das lâmpadas restantes por LED de alta eficiência e sensores de presença em áreas de baixo fluxo.",
    detailedDescription:
      "Aproximadamente 35% da iluminação da planta ainda utiliza tecnologias menos eficientes como fluorescentes T8. A substituição por LED reduziria o consumo destes sistemas em até 60%. Adicionalmente, áreas como corredores secundários, depósitos e estacionamentos podem se beneficiar de sensores de presença, reduzindo o tempo de operação em até 70%.",
    implementation: [
      "Substituir lâmpadas fluorescentes por LED de alta eficiência",
      "Instalar sensores de presença em áreas de baixo fluxo",
      "Implementar controle de iluminação baseado em luminosidade natural em áreas próximas às janelas",
    ],
    impact: "medium",
    savings: "R$750/mês",
    paybackTime: "9 meses",
    implementationDifficulty: "moderate",
    category: "hardware",
    ROI: "130% ao ano",
    icon: Lightbulb,
    sectors: ["Geral", "Administrativo", "Estacionamento"],
    potentialIssues:
      "Requer investimento inicial e pode causar interrupções temporárias durante instalação",
    estimatedTimeToImplement: "1 mês",
  },
  {
    id: 4,
    title: "Manutenção preventiva de compressores",
    description:
      "Os compressores da linha 3 mostram sinais de ineficiência. Manutenção preventiva pode evitar perdas energéticas.",
    detailedDescription:
      "A análise de dados aponta que os compressores da linha 3 estão consumindo aproximadamente 15% mais energia que unidades similares para o mesmo volume de trabalho. Os padrões de consumo e vibração sugerem possíveis problemas de vedação ou desgaste que podem ser resolvidos com manutenção preventiva.",
    implementation: [
      "Realizar inspeção detalhada dos compressores da linha 3",
      "Substituir vedações e componentes desgastados",
      "Implementar programa de manutenção preditiva baseada em consumo energético",
    ],
    impact: "high",
    savings: "R$1.200/mês",
    paybackTime: "2 meses",
    implementationDifficulty: "moderate",
    category: "maintenance",
    ROI: "600% ao ano",
    icon: Settings,
    sectors: ["Produção"],
    potentialIssues:
      "Requer parada programada da linha 3 por aproximadamente 8 horas",
    estimatedTimeToImplement: "2 semanas para agendamento e execução",
  },
  {
    id: 5,
    title: "Instalação de variadores de frequência",
    description:
      "Implementação de VFDs em motores das bombas de circulação para ajuste automático baseado na demanda.",
    detailedDescription:
      "As bombas de circulação do sistema de refrigeração operam continuamente a velocidade constante, independentemente da carga térmica. A instalação de variadores de frequência permitiria que os motores ajustassem a velocidade de acordo com a demanda real, resultando em economia significativa em períodos de baixa carga.",
    implementation: [
      "Instalar VFDs nos motores das bombas principais",
      "Implementar controle baseado em temperatura e pressão do sistema",
      "Configurar parâmetros de operação para diferentes cenários de carga",
    ],
    impact: "high",
    savings: "R$1.850/mês",
    paybackTime: "8 meses",
    implementationDifficulty: "complex",
    category: "hardware",
    ROI: "150% ao ano",
    icon: BarChart,
    sectors: ["Refrigeração", "Utilidades"],
    potentialIssues:
      "Requer investimento inicial significativo e parada programada para instalação",
    estimatedTimeToImplement: "2 meses",
  },
  {
    id: 6,
    title: "Consolidação de servidores",
    description:
      "Virtualização e consolidação dos servidores locais para reduzir consumo energético e necessidade de refrigeração.",
    detailedDescription:
      "A sala de servidores atual opera com 12 servidores físicos com baixa utilização média (30-40%). A virtualização e consolidação para 4 servidores mais eficientes reduziria o consumo direto e a necessidade de refrigeração, além de facilitar a administração e backup.",
    implementation: [
      "Implementar solução de virtualização para os servidores existentes",
      "Migrar serviços para nova infraestrutura de forma gradual",
      "Ajustar sistema de refrigeração da sala de servidores para nova carga térmica",
    ],
    impact: "medium",
    savings: "R$650/mês",
    paybackTime: "14 meses",
    implementationDifficulty: "complex",
    category: "hardware",
    ROI: "85% ao ano",
    icon: Zap,
    sectors: ["TI", "Administrativo"],
    potentialIssues:
      "Requer planejamento cuidadoso para evitar interrupção de serviços críticos",
    estimatedTimeToImplement: "3 meses",
  },
  {
    id: 7,
    title: "Recuperação de calor residual",
    description:
      "Implementação de sistema para aproveitar calor residual dos processos de resfriamento para pré-aquecimento de água.",
    detailedDescription:
      "Os condensadores do sistema de refrigeração dissipam quantidade significativa de calor. A implementação de trocadores de calor permitiria aproveitar esta energia para pré-aquecer água utilizada em processos industriais e sanitários, reduzindo o consumo energético para aquecimento.",
    implementation: [
      "Instalar trocadores de calor nos condensadores principais",
      "Implementar sistema de circulação e armazenamento de água pré-aquecida",
      "Integrar com sistemas existentes de água quente",
    ],
    impact: "high",
    savings: "R$1.450/mês",
    paybackTime: "18 meses",
    implementationDifficulty: "complex",
    category: "hardware",
    ROI: "65% ao ano",
    icon: TrendingDown,
    sectors: ["Utilidades", "Produção"],
    potentialIssues:
      "Requer investimento significativo e modificações no sistema de refrigeração",
    estimatedTimeToImplement: "6 meses",
  },
  {
    id: 8,
    title: "Programa de conscientização energética",
    description:
      "Implementação de programa de conscientização e incentivos para funcionários reduzirem desperdícios energéticos.",
    detailedDescription:
      "Programas estruturados de conscientização energética, com metas claras e incentivos para funcionários, podem reduzir de 3-5% do consumo total através da mudança de comportamentos simples como desligar equipamentos ociosos, reportar vazamentos de ar comprimido e otimizar uso de equipamentos.",
    implementation: [
      "Desenvolver material educativo específico para cada setor",
      "Implementar sistema de reconhecimento para equipes que atingirem metas de economia",
      "Realizar auditorias periódicas com participação dos funcionários",
    ],
    impact: "medium",
    savings: "R$580/mês",
    paybackTime: "3 meses",
    implementationDifficulty: "easy",
    category: "settings",
    ROI: "400% ao ano",
    icon: AlertTriangle,
    sectors: ["Todos"],
    potentialIssues:
      "Requer engajamento contínuo para manter resultados a longo prazo",
    estimatedTimeToImplement: "1 mês",
  },
];

export default function SuggestionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [impactFilter, setImpactFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  // Filter suggestions based on search term and filters
  const filteredSuggestions = optimizationSuggestions.filter((suggestion) => {
    const matchesSearch =
      suggestion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      suggestion.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || suggestion.category === categoryFilter;

    const matchesImpact =
      impactFilter === "all" || suggestion.impact === impactFilter;

    const matchesDifficulty =
      difficultyFilter === "all" ||
      (difficultyFilter === "easy" &&
        suggestion.implementationDifficulty === "easy") ||
      (difficultyFilter === "moderate" &&
        suggestion.implementationDifficulty === "moderate") ||
      (difficultyFilter === "complex" &&
        suggestion.implementationDifficulty === "complex");

    return (
      matchesSearch && matchesCategory && matchesImpact && matchesDifficulty
    );
  });

  // Calculate total potential savings
  const totalSavings = filteredSuggestions.reduce((total, suggestion) => {
    const savingsValue = parseFloat(
      suggestion.savings
        .replace("R$", "")
        .replace("/mês", "")
        .replace(".", "")
        .replace(",", ".")
    );
    return total + savingsValue;
  }, 0);

  // Function to get category name
  const getCategoryName = (categoryId: string): string => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : categoryId;
  };

  // Function to render impact badge
  const renderImpactBadge = (impact: ImpactLevel): React.ReactElement => {
    let colorClass = "";
    let label = "";

    switch (impact) {
      case "high":
        colorClass =
          "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400";
        label = "Alto";
        break;
      case "medium":
        colorClass =
          "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400";
        label = "Médio";
        break;
      case "low":
        colorClass =
          "bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400";
        label = "Baixo";
        break;
      default:
        colorClass =
          "bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400";
        label = impact;
    }

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
      >
        {label}
      </span>
    );
  };

  // Function to render difficulty badge
  const renderDifficultyBadge = (
    difficulty: ImplementationDifficulty
  ): React.ReactElement => {
    let colorClass = "";
    let label = "";

    switch (difficulty) {
      case "easy":
        colorClass =
          "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400";
        label = "Fácil";
        break;
      case "moderate":
        colorClass =
          "bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400";
        label = "Moderada";
        break;
      case "complex":
        colorClass =
          "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400";
        label = "Complexa";
        break;
      default:
        colorClass =
          "bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400";
        label = "Desconhecido";
    }

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
      >
        {label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Sugestões de Otimização
        </h2>
        <div className="mt-3 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
          <div className="relative w-full sm:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full sm:w-64 pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Buscar sugestões..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none w-full sm:w-auto justify-center"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} className="mr-2" />
            Filtros {showFilters ? "(Ocultar)" : "(Mostrar)"}
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Categoria
            </label>
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Impacto
            </label>
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
              value={impactFilter}
              onChange={(e) => setImpactFilter(e.target.value)}
            >
              {impacts.map((impact) => (
                <option key={impact.id} value={impact.id}>
                  {impact.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Implementação
            </label>
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty.id} value={difficulty.id}>
                  {difficulty.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Summary card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600">
              <Lightbulb size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Sugestões Encontradas
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                {filteredSuggestions.length}
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600">
              <DollarSign size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Economia Potencial
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                R${" "}
                {totalSavings.toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                /mês
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/20 text-amber-600">
              <BarChart2 size={20} />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Economia Anual Estimada
              </h3>
              <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                R${" "}
                {(totalSavings * 12).toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suggestions list */}
      <div className="space-y-4">
        {filteredSuggestions.length > 0 ? (
          filteredSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center">
                  {React.createElement(suggestion.icon, { size: 20 })}
                </div>
                <div className="ml-4 flex-grow">
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                      {suggestion.title}
                    </h4>
                    <div className="mt-1 sm:mt-0 flex items-center space-x-2">
                      {renderImpactBadge(suggestion.impact)}
                      {renderDifficultyBadge(
                        suggestion.implementationDifficulty
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-gray-600 dark:text-gray-300">
                    {suggestion.detailedDescription}
                  </p>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Economia Mensal
                      </h5>
                      <p className="text-green-600 dark:text-green-400 font-semibold">
                        {suggestion.savings}
                      </p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        ROI
                      </h5>
                      <p className="text-gray-600 dark:text-gray-300">
                        {suggestion.ROI}
                      </p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Tempo de Retorno
                      </h5>
                      <p className="text-gray-600 dark:text-gray-300">
                        {suggestion.paybackTime}
                      </p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Categoria
                      </h5>
                      <p className="text-gray-600 dark:text-gray-300">
                        {getCategoryName(suggestion.category)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Passos para Implementação
                    </h5>
                    <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-300 space-y-1">
                      {suggestion.implementation.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {suggestion.sectors.map((sector, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Link
                      href={`/dashboard/suggestions/${suggestion.id}`}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Ver detalhes
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              Nenhuma sugestão encontrada com os filtros atuais.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
