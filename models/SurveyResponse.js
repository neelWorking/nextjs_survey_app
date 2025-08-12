import mongoose from "mongoose";

const { Schema } = mongoose;

const responseSchema = new Schema(
  {
    surveyTitle: {
      type: String,
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User", // Reference to your users collection
      required: true,
    },
    responses: {
      type: Array, // You can also define a specific structure if needed
      default: [],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

export default mongoose.models.SurveyResponse ||
  mongoose.model("SurveyResponse", responseSchema);
