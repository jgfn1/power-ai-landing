"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Database, Cpu, Server, Cloud, Lock } from "lucide-react";

// Feature Box Component
const FeatureBox = ({
  icon,
  title,
  description,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{description}</p>
    </motion.div>
  );
};

export default function TechnologySection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: <Brain className="text-blue-600" size={24} />,
      title: "Aprendizado de Máquina Avançado",
      description:
        "Modelos de machine learning de última geração treinados especificamente para o setor elétrico brasileiro.",
    },
    {
      icon: <Database className="text-blue-600" size={24} />,
      title: "Big Data & Análise em Tempo Real",
      description:
        "Processamento de milhões de pontos de dados por segundo para detectar padrões e anomalias instantaneamente.",
    },
    {
      icon: <Cpu className="text-blue-600" size={24} />,
      title: "Computação de Alto Desempenho",
      description:
        "Infraestrutura de processamento otimizada para operações complexas de IA com resposta em milissegundos.",
    },
    {
      icon: <Cloud className="text-blue-600" size={24} />,
      title: "Arquitetura em Nuvem Híbrida",
      description:
        "Flexibilidade para operação em nuvem, on-premise ou em modelos híbridos, conforme necessidade do cliente.",
    },
    {
      icon: <Server className="text-blue-600" size={24} />,
      title: "Integração com Sistemas Legados",
      description:
        "Conectividade perfeita com SCADA, ERP, MES e outros sistemas existentes na infraestrutura energética.",
    },
    {
      icon: <Lock className="text-blue-600" size={24} />,
      title: "Segurança de Ponta a Ponta",
      description:
        "Proteção avançada dos dados com criptografia, controle de acesso e conformidade com LGPD e padrões internacionais.",
    },
  ];

  return (
    <section id="tecnologia" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute h-full w-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_40%)]"></div>
        <div className="absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16" ref={ref}>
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
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Tecnologia de Ponta
            </span>{" "}
            Desenvolvida no Brasil
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Nossa stack tecnológica combina as mais avançadas ferramentas de IA
            com profundo conhecimento do setor elétrico brasileiro para criar
            soluções verdadeiramente inovadoras.
          </motion.p>
        </div>

        {/* Technology features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureBox
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>

        {/* Interactive visualization */}
        <motion.div
          className="mt-20 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="p-6 sm:p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Nossa Arquitetura de IA</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Uma visão geral da nossa arquitetura de inteligência artificial
              aplicada ao setor elétrico.
            </p>

            {/* Placeholder for an interactive visualization or diagram */}
            <div className="h-96 rounded-lg bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
              <div className="text-gray-500 dark:text-gray-400">
                <p className="font-medium text-lg">
                  Visualização Interativa da Arquitetura de IA
                </p>
                <p className="text-sm mt-2">
                  Ilustração da integração entre componentes de dados, análise e
                  decisão
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { value: "30M+", label: "Pontos de dados processados diariamente" },
            { value: "99.9%", label: "Precisão na previsão de falhas" },
            { value: ">200", label: "Especialistas em IA e energia" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-500 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
