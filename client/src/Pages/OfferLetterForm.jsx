import React, { useState } from "react";
import { toast } from "react-toastify";
import { useGenerateOfferLetterMutation } from "../features/careers/OfferletterSlice";
import "./OfferLetterForm.css";

const OfferLetterForm = () => {
  const [formData, setFormData] = useState({
    candidate_name: "",
    candidate_email: "",
    college_name: "",
    designation: "",
    joining_date: "",
    duration: "",
    stipend: "",
    issue_date: "",
  });

  const [generateOfferLetter, { isLoading }] =
    useGenerateOfferLetterMutation();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const blob = await generateOfferLetter(formData).unwrap();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = `${formData.candidate_name.replace(
        /\s+/g,
        "_"
      )}_Offer_Letter.pdf`;

      document.body.appendChild(a);

      a.click();

      a.remove();

      window.URL.revokeObjectURL(url);

      toast.success("Offer Letter generated successfully.");
    } catch (err) {
      console.error(err);

      toast.error("Failed to generate Offer Letter.");
    }
  };

  return (
    <div className="offer-container">
      <form className="offer-form" onSubmit={handleSubmit}>
        <h2>Generate Offer Letter</h2>

        <div className="form-group">
          <label>Candidate Name</label>

          <input
            type="text"
            name="candidate_name"
            value={formData.candidate_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            name="candidate_email"
            value={formData.candidate_email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>College Name</label>

          <input
            type="text"
            name="college_name"
            value={formData.college_name}
            onChange={handleChange}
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
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Joining Date</label>

            <input
              type="date"
              name="joining_date"
              value={formData.joining_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Issue Date</label>

            <input
              type="date"
              name="issue_date"
              value={formData.issue_date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Duration</label>

            <input
              type="text"
              name="duration"
              placeholder="Eg. 3 Months"
              value={formData.duration}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Stipend</label>

            <input
              type="text"
              name="stipend"
              placeholder="Eg. ₹15000 / Month"
              value={formData.stipend}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Generating..." : "Generate Offer Letter"}
        </button>
      </form>
    </div>
  );
};

export default OfferLetterForm;