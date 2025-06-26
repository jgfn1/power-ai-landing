import mongoose, { Document, Schema } from "mongoose";

export interface IApiUsage extends Document {
  service: "OpenAI" | "Claude" | "Gemini" | "Others";
  count: number;
  percentage: number;
  date: Date;
  createdAt: Date;
}

const ApiUsageSchema = new Schema<IApiUsage>(
  {
    service: {
      type: String,
      enum: ["OpenAI", "Claude", "Gemini", "Others"],
      required: true,
    },
    count: {
      type: Number,
      required: true,
      default: 0,
    },
    percentage: {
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

export default mongoose.model<IApiUsage>("ApiUsage", ApiUsageSchema);
