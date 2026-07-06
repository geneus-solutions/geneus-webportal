import express from "express";

import {
  generateOfferLetter,
  verifyOfferLetter,
  getAllOfferLetters,
} from "../controllers/offerLetterController.js";

const router = express.Router();


router.post("/generate", generateOfferLetter);


router.get("/", getAllOfferLetters);

router.get("/verify/:offerLetterId", verifyOfferLetter);

export default router;