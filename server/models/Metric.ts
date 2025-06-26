import mongoose, { Document, Schema } from "mongoose";

export interface IMetric extends Document {
  type: "totalUsers" | "revenue" | "requests" | "apiUsage";
  value: number;
  previousValue: number;
  percentageChange: number;
  date: Date;
  createdAt: Date;
}

const MetricSchema = new Schema<IMetric>(
  {
    type: {
      type: String,
      enum: ["totalUsers", "revenue", "requests", "apiUsage"],
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    previousValue: {
      type: Number,
      required: true,
      default: 0,
    },
    percentageChange: {
      type: Number,
      required: true,
      default: 0,
    },
    date: {
      type: Date,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IMetric>("Metric", MetricSchema);
