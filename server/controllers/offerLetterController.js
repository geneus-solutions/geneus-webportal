import OfferLetter from "../models/OfferLetter.js";
import { generateOfferLetterPDF } from "../utils/generateOfferLetterPDF.js";

// ==========================================
// Generate Offer Letter
// ==========================================

export const generateOfferLetter = async (req, res) => {
  try {
    const {
      candidate_name,
      candidate_email,
      college_name,
      designation,
      joining_date,
      duration,
      stipend,
      issue_date,
    } = req.body;

    const offerLetterId = await generateOfferLetterId();

    await OfferLetter.create({
      offer_letter_id: offerLetterId,
      candidate_name,
      candidate_email,
      college_name,
      designation,
      joining_date,
      duration,
      stipend,
      issue_date,
      generated_date: new Date(),
    });

    generateOfferLetterPDF(
      {
        offerLetterId,
        candidateName: candidate_name,
        collegeName: college_name,
        designation,
        joiningDate: joining_date,
        duration,
        stipend,
        issueDate: issue_date,
      },
      res
    );
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error generating offer letter",
    });
  }
};

// ==========================================
// Verify Offer Letter
// ==========================================

export const verifyOfferLetter = async (req, res) => {
  try {
    const offerLetter = await OfferLetter.findOne({
      offer_letter_id: req.params.offerLetterId,
    });

    if (!offerLetter) {
      return res.status(404).json({
        valid: false,
        message: "Offer Letter not found!",
      });
    }

    res.json({
      valid: true,
      offerLetter,
    });
  } catch (error) {
    res.status(500).json({
      message: "Verification failed",
    });
  }
};

// ==========================================
// Get All Offer Letters
// ==========================================

export const getAllOfferLetters = async (req, res) => {
  try {
    const offerLetters = await OfferLetter.find().sort({
      createdAt: -1,
    });

    res.json(offerLetters);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching offer letters",
    });
  }
};

// ==========================================
// Generate Offer Letter ID
// ==========================================

export const generateOfferLetterId = async () => {
  const year = new Date().getFullYear();

  const lastOfferLetter = await OfferLetter.findOne({
    offer_letter_id: {
      $regex: `GS-OFF-${year}`,
    },
  }).sort({
    createdAt: -1,
  });

  let nextNumber = 1;

  if (lastOfferLetter) {
    const lastNumber = parseInt(
      lastOfferLetter.offer_letter_id.split("-")[3]
    );

    nextNumber = lastNumber + 1;
  }

  return `GS-OFF-${year}-${String(nextNumber).padStart(4, "0")}`;
};