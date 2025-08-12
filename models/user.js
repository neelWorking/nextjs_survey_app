import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);

const response = [
  {
    question_1: [
      {
        option_1: {
          option_title: "",
          option_answer: "",
        },
      },
      {
        option_2: {
          option_title: "",
          option_answer: "",
        },
      },
      {
        option_3: {
          option_title: "",
          option_answer: "",
        },
      },
    ],
    question_2: [
      {
        option_1: {
          option_title: "",
          option_answer: "",
        },
      },
      {
        option_2: {
          option_title: "",
          option_answer: "",
        },
      },
      {
        option_3: {
          option_title: "",
          option_answer: "",
        },
      },
    ],
  },
];
