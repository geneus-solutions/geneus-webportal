import React, { useState } from "react";
import { toast } from "react-toastify";
import { useGenerateInternshipCertificateMutation } from "../features/careers/InternshipCertificateSlice";
import "./CertificateForm.css";

const InternshipCertificateForm = () => {
  const [formData, setFormData] = useState({
    student_name: "",
    student_email: "",
    college_name: "",
    designation: "",
    certification_date: "",
  });

  const [generateCertificate, { isLoading }] =
    useGenerateInternshipCertificateMutation();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const blob = await generateCertificate(formData).unwrap();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = `${formData.student_name.replace(
        /\s+/g,
        "_"
      )}_Internship_Certificate.pdf`;

      document.body.appendChild(a);

      a.click();

      a.remove();

      window.URL.revokeObjectURL(url);

      toast.success("Internship certificate generated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate internship certificate.");
    }
  };

  return (
    <div className="certificate-container">
      <form className="certificate-form" onSubmit={handleSubmit}>
        <h2>Generate Internship Certificate</h2>

        <div className="form-group">
          <label>Student Name</label>

          <input
            type="text"
            name="student_name"
            value={formData.student_name}
            onChange={handleChange}
            placeholder="Enter Student Name"
            required
          />
        </div>

        <div className="form-group">
          <label>Student Email</label>

          <input
            type="email"
            name="student_email"
            value={formData.student_email}
            onChange={handleChange}
            placeholder="Enter Student Email"
          />
        </div>

        <div className="form-group">
          <label>College Name</label>

          <input
            type="text"
            name="college_name"
            value={formData.college_name}
            onChange={handleChange}
            placeholder="Enter College Name"
            required
          />
        </div>

        <div className="form-group">
          <label>Designation</label>

          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Full Stack Development Intern"
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Certification</label>

          <input
            type="date"
            name="certification_date"
            value={formData.certification_date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading
            ? "Generating..."
            : "Generate Internship Certificate"}
        </button>
      </form>
    </div>
  );
};

export default InternshipCertificateForm;