import mongoose, { Document, Schema } from "mongoose";

export interface IActivity extends Document {
  type: "newRequest" | "requestCompleted" | "newUser" | "newContact";
  title: string;
  description: string;
  user?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const ActivitySchema = new Schema<IActivity>(
  {
    type: {
      type: String,
      enum: ["newRequest", "requestCompleted", "newUser", "newContact"],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: false,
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

export default mongoose.model<IActivity>("Activity", ActivitySchema);
