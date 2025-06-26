import { Request, Response } from "express";
import Metric from "../models/Metric";
import Activity from "../models/Activity";
import ApiUsage from "../models/ApiUsage";
import User from "../models/User";
import Contact from "../models/Contact";

// Get dashboard metrics
export const getDashboardMetrics = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    // Get latest metrics
    const totalUsers = await Metric.findOne({ type: "totalUsers" }).sort({
      date: -1,
    });
    const revenue = await Metric.findOne({ type: "revenue" }).sort({
      date: -1,
    });
    const requests = await Metric.findOne({ type: "requests" }).sort({
      date: -1,
    });
    const apiUsage = await Metric.findOne({ type: "apiUsage" }).sort({
      date: -1,
    });

    // If not available, generate default metrics for demo
    const metrics = {
      totalUsers: totalUsers || {
        type: "totalUsers",
        value: 2853,
        previousValue: 2536,
        percentageChange: 12.5,
      },
      revenue: revenue || {
        type: "revenue",
        value: 45231.89,
        previousValue: 42194.4,
        percentageChange: 7.2,
      },
      requests: requests || {
        type: "requests",
        value: 124592,
        previousValue: 104349,
        percentageChange: 19.4,
      },
      apiUsage: apiUsage || {
        type: "apiUsage",
        value: 82,
        previousValue: 78,
        percentageChange: 5.2,
      },
    };

    return res.status(200).json({ metrics });
  } catch (error) {
    console.error("Error fetching metrics:", error);
    return res
      .status(500)
      .json({ message: "Erro ao buscar métricas do dashboard." });
  }
};

// Get recent activities
export const getRecentActivities = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const limit = parseInt(req.query.limit as string) || 5;

    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("user", "name email");

    return res.status(200).json({ activities });
  } catch (error) {
    console.error("Error fetching activities:", error);
    return res
      .status(500)
      .json({ message: "Erro ao buscar atividades recentes." });
  }
};

// Get API usage breakdown
export const getApiUsageBreakdown = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    // Get API usage breakdown
    const apiUsage = await ApiUsage.find().sort({ percentage: -1 }).limit(4);

    // If not available, return default data for demo
    if (apiUsage.length === 0) {
      const defaultApiUsage = [
        { service: "OpenAI", count: 450, percentage: 45 },
        { service: "Claude", count: 280, percentage: 28 },
        { service: "Gemini", count: 150, percentage: 15 },
        { service: "Others", count: 120, percentage: 12 },
      ];

      return res.status(200).json({ apiUsage: defaultApiUsage });
    }

    return res.status(200).json({ apiUsage });
  } catch (error) {
    console.error("Error fetching API usage:", error);
    return res
      .status(500)
      .json({ message: "Erro ao buscar dados de uso de API." });
  }
};

// Update metrics (admin only, for demonstration)
export const updateMetrics = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { type, value, previousValue } = req.body;

    if (!type || value === undefined || previousValue === undefined) {
      return res
        .status(400)
        .json({ message: "Dados incompletos para atualização de métrica." });
    }

    const percentageChange = ((value - previousValue) / previousValue) * 100;

    const metric = new Metric({
      type,
      value,
      previousValue,
      percentageChange,
      date: new Date(),
    });

    await metric.save();

    return res.status(200).json({
      message: "Métrica atualizada com sucesso.",
      metric,
    });
  } catch (error) {
    console.error("Error updating metric:", error);
    return res.status(500).json({ message: "Erro ao atualizar métrica." });
  }
};

// Get combined dashboard data
export const getDashboardData = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    // Count real data
    const userCount = await User.countDocuments();
    const contactCount = await Contact.countDocuments();

    // Get recent activities
    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name email");

    // Get API usage
    const defaultApiUsage = [
      { service: "OpenAI", count: 450, percentage: 45 },
      { service: "Claude", count: 280, percentage: 28 },
      { service: "Gemini", count: 150, percentage: 15 },
      { service: "Others", count: 120, percentage: 12 },
    ];

    // Create metrics based on real data when possible
    const metrics = {
      totalUsers: {
        type: "totalUsers",
        value: userCount > 0 ? userCount : 2853,
        previousValue: userCount > 0 ? Math.floor(userCount * 0.9) : 2536,
        percentageChange: 12.5,
      },
      revenue: {
        type: "revenue",
        value: 45231.89,
        previousValue: 42194.4,
        percentageChange: 7.2,
      },
      requests: {
        type: "requests",
        value: contactCount > 0 ? contactCount * 50 : 124592,
        previousValue:
          contactCount > 0 ? Math.floor(contactCount * 45) : 104349,
        percentageChange: 19.4,
      },
      apiUsage: {
        type: "apiUsage",
        value: 82,
        previousValue: 78,
        percentageChange: 5.2,
      },
    };

    return res.status(200).json({
      metrics,
      activities,
      apiUsage: defaultApiUsage,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res
      .status(500)
      .json({ message: "Erro ao buscar dados do dashboard." });
  }
};
