import mongoose from "mongoose";

const offerLetterSchema = new mongoose.Schema({
  offer_letter_id: {
    type: String,
    required: true,
    unique: true,
  },

  offer_type: {
    type: String,
    enum: ["internship", "job"],
    required: true,
  },

  employment_type: {
    type: String,
    enum: ["contract", "permanent"],
    required: function () {
      return this.offer_type === "job";
    },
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
    required: function () {
      return this.offer_type === "internship";
    },
  },

  college_address: {
    type: String,
    required: function () {
      return this.offer_type === "internship";
    },
  },

  residential_address: {
    type: String,
    default: "",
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
    default: "",
  },

  stipend: {
    type: String,
    required: function () {
      return this.offer_type === "internship";
    },
  },

  salary: {
    type: String,
    required: function () {
      return this.offer_type === "job";
    },
  },

  issue_date: {
    type: Date,
    required: true,
  },

  verification_url: { type: String },

  generated_date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("OfferLetter", offerLetterSchema);
