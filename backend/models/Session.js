import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    anonId: { type: String, required: true },
    meta: {
      ua: { type: String, default: "" },
      ip: { type: String },
      sessionStart: { type: Date, default: Date.now },
      sessionEnd: { type: Date },
      totalPlayTime: { type: Number, default: 0 }, // in seconds
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Session = mongoose.model("Session", sessionSchema);
