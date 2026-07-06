import express from "express";

import { generateInternshipCertificate,
    verifyInternshipCertificate,
    getAllInternshipCertificates,
} from "../controllers/internshipCertificateController.js";


const router = express.Router();

router.post("/generate", generateInternshipCertificate);

router.get("/verify/:certificateId", verifyInternshipCertificate);

router.get("/", getAllInternshipCertificates);

export default router;