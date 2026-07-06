import mongoose from "mongoose";

const internshipCertificateSchema = new mongoose.Schema(
  {
    certificate_id: {
      type: String,
      required: true,
      unique: true,
    },
    student_name: {
      type: String,
      required: true,
    },
    student_email: {
      type: String,
    },
    college_name: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    certification_date: {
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

export default mongoose.model(
  "InternshipCertificate",
  internshipCertificateSchema
);