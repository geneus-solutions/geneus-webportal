import React, { useState } from "react";
import { toast } from "react-toastify";
import { useGenerateOfferLetterMutation } from "../features/careers/OfferletterSlice";
import "./OfferLetterForm.css";

const OfferLetterForm = () => {
  const [formData, setFormData] = useState({
   
    offer_type: "internship",
    employment_type: "",
    candidate_name: "",
    candidate_email: "",
    college_name: "",
    college_address: "",
    residential_address: "",
    designation: "",
    joining_date: "",
    issue_date: "",
    duration: "",
    stipend: "",
    salary: "",
    offerLetterId: "",
    verificationUrl: "",
  });

  const [generateOfferLetter, { isLoading }] =
    useGenerateOfferLetterMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;

   
    if (name === "offer_type") {
      setFormData((prev) => ({
        ...prev,
        offer_type: value,
       
        employment_type: "",
        college_name: "",
        college_address: "",
        residential_address: "",
        duration: "",
        stipend: "",
        salary: "",
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        offerLetterId: formData.offerLetterId,
        verificationUrl: formData.verificationUrl
      };

      
      if (payload.offer_type === "internship") {
        delete payload.employment_type;
        delete payload.salary;
        delete payload.residential_address;
      }

     
      if (
        payload.offer_type === "job" &&
        payload.employment_type === "permanent"
      ) {
        delete payload.duration;
      }

   
      if (payload.offer_type === "job") {
        delete payload.college_name;
        delete payload.college_address;
        delete payload.stipend;
      }

      const blob = await generateOfferLetter(payload).unwrap();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = `${formData.candidate_name.replace(/\s+/g, "_")}_Offer_Letter.pdf`;

      a.click();

      window.URL.revokeObjectURL(url);

      toast.success("Offer Letter generated successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate Offer Letter.");
    }
  };

  const resetForm = () => {
    setFormData({
      offer_type: "internship",
      employment_type: "",
      candidate_name: "",
      candidate_email: "",
      college_name: "",
      college_address: "",
      residential_address: "",
      designation: "",
      joining_date: "",
      issue_date: "",
      duration: "",
      stipend: "",
      salary: "",
    });
  };

  return (
    <div className="offer-container">
      <form className="offer-form" onSubmit={handleSubmit}>
        <h2>Generate Offer Letter</h2>

        {/* ===========================
            Offer Type
        ============================ */}

        <div className="form-group">
          <label>Offer Type</label>
          <select
            name="offer_type"
            value={formData.offer_type}
            onChange={handleChange}
          >
            <option value="internship">Internship</option>
            <option value="job">Job</option>
          </select>
        </div>

        {/* ===========================
            Employment Type
        ============================ */}

        {formData.offer_type === "job" && (
          <div className="form-group">
            <label>Employment Type</label>
            <select
              name="employment_type"
              value={formData.employment_type}
              onChange={handleChange}
              required
            >
              <option value="">Select Employment Type</option>
              <option value="contract">Contract Employee</option>
              <option value="permanent">Permanent Employee</option>
            </select>
          </div>
        )}

        {/* ===========================
            Candidate Details
        ============================ */}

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

        {/* ===========================
            Internship Fields
        ============================ */}

        {formData.offer_type === "internship" && (
          <>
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
              <label>College Address</label>
              <textarea
                rows="3"
                name="college_address"
                value={formData.college_address}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {/* ===========================
            Job Fields
        ============================ */}

        {formData.offer_type === "job" && (
          <div className="form-group">
            <label>Residential Address</label>
            <textarea
              rows="3"
              name="residential_address"
              value={formData.residential_address}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* ===========================
            Designation
        ============================ */}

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

        {/* ===========================
            Dates
        ============================ */}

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

        {/* ===========================
            Duration
        ============================ */}

        {(formData.offer_type === "internship" ||
          formData.employment_type === "contract") && (
          <div className="form-group">
            <label>Duration</label>
            <input
              type="text"
              name="duration"
              placeholder="Ex: 3 Months"
              value={formData.duration}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* ===========================
            Salary / Stipend
        ============================ */}

        {formData.offer_type === "internship" ? (
          <div className="form-group">
            <label>Stipend</label>
            <input
              type="text"
              name="stipend"
              placeholder="Ex: 15000 / Month"
              value={formData.stipend}
              onChange={handleChange}
            />
          </div>
        ) : (
          <div className="form-group">
            <label>Salary</label>
            <input
              type="text"
              name="salary"
              placeholder="Ex: 8 LPA"
              value={formData.salary}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* ===========================
            Form Actions
        ============================ */}

        <div className="form-actions">
          <button
            type="submit"
            disabled={isLoading}
            className="submit-btn"
          >
            {isLoading ? "Generating..." : "Generate Offer Letter"}
          </button>

          <button
            type="button"
            className="reset-btn"
            onClick={resetForm}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default OfferLetterForm;