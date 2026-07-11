import OfferLetter from "../models/OfferLetter.js";
import { generateOfferLetterPDF } from "../utils/generateOfferLetterPDF.js";



export const generateOfferLetter = async (req, res) => {
  try {
    const {
      offer_type,
      employment_type,

      candidate_name,
      candidate_email,

      college_name,
      college_address,

      residential_address,

      designation,

      joining_date,

      duration,

      stipend,

      salary,

      issue_date,

      verificationUrl,
    } = req.body;

    const offerLetterId = await generateOfferLetterId();

    let finalVerificationUrl = verificationUrl;
    if (!finalVerificationUrl) {
      const baseUrl =
        process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;
      finalVerificationUrl = `${baseUrl}/verify-offer/${offerLetterId}`;
      console.log("Generated fallback verification URL:", finalVerificationUrl);
    }

    await OfferLetter.create({
      offer_letter_id: offerLetterId,

      offer_type,
      employment_type,

      candidate_name,
      candidate_email,

      college_name,
      college_address,

      residential_address,

      designation,

      joining_date,

      duration,

      stipend,

      salary,

      issue_date,

      verification_url: finalVerificationUrl,

      generated_date: new Date(),
    });

    return generateOfferLetterPDF(
      {
        offerLetterId,

        offerType: offer_type,
        employmentType: employment_type,

        candidateName: candidate_name,
        candidateEmail: candidate_email,

        collegeName: college_name,
        collegeAddress: college_address,

        residentialAddress: residential_address,

        designation,

        joiningDate: joining_date,

        duration,

        stipend,

        salary,

        issueDate: issue_date,
      },
      res,
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Error generating offer letter",
      error: error.message,
    });
  }
};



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
    const lastNumber = parseInt(lastOfferLetter.offer_letter_id.split("-")[3]);

    nextNumber = lastNumber + 1;
  }

  return `GS-OFF-${year}-${String(nextNumber).padStart(4, "0")}`;
};
