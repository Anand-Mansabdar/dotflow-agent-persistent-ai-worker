import mongoose, { trusted } from "mongoose";

const botSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 6000,
    },
    avatar: {
      type: String,
      default: "/character_1.png",
    },
    instructions: {
      type: String,
      default: "",
      maxlength: 6000,
    },
    enabledTools: {
      webSearch: {
        type: Boolean,
        default: true,
      },
      browserAutomation: {
        type: Boolean,
        default: true,
      },
      apiRequests: {
        type: Boolean,
        default: false,
      },
      reportGeneration: {
        type: Boolean,
        default: true,
      },
      imageGeneration: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true },
);

botSchema.index({ userId: 1, createdAt: -1 });

export const botModel = mongoose.model("Bot", botSchema);
