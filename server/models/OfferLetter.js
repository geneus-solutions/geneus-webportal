import mongoose from "mongoose";

const offerLetterSchema = new mongoose.Schema(
  {
    offer_letter_id: {
      type: String,
      required: true,
      unique: true,
    },

    candidate_name: {
      type: String,
      required: true,
    },

    candidate_email: {
      type: String,
      required: true,
    },

    college_name: {
      type: String,
      required: true,
    },

    designation: {
      type: String,
      required: true,
    },

    joining_date: {
      type: Date,
      required: true,
    },

    duration: {
      type: String,
      required: true,
    },

    stipend: {
      type: String,
      default: "Unpaid",
    },

    issue_date: {
      type: Date,
      required: true,
    },

    generated_date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("OfferLetter", offerLetterSchema);