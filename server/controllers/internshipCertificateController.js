import InternshipCertificate from '../models/internshipCertificate.js';
import { generateInternshipPDF } from "../utils/generateInternshipCertificatePDF.js";

export const generateInternshipCertificate = async (req, res) => {
    try {
        const {
            student_name,
            student_email,
            college_name,
            designation,
            certification_date,
        } = req.body;

        const certificateId = await generateInternshipCertificateId();

        await InternshipCertificate.create({
            certificate_id: certificateId,
            student_name,
            student_email,
            college_name,
            designation,
            certification_date,
            generated_date: new Date(),

        });

        generateInternshipPDF({
            certificateId,
            studentName: student_name,
            collegeName: college_name,
            designation,
            certificationDate: certification_date,
        },
    res
)

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error generating internship certificate",
        })
    }
}

export const verifyInternshipCertificate = async (req, res) => {
    try {
        const  certificate = await InternshipCertificate.findOne({
            certificate_id: req.params.certificateId,
        })

        if(!certificate) {
            return res.status(404).json({
                valid: false,
                message: "Certificate not found!",
            });
        }

        res.json({
            valid: true,
            certificate,
        })
    } catch (error) {
        res.status(500).json({
            message: "Verification failed",
        })
    }
}

export const getAllInternshipCertificates = async (req, res) => {
    try {
        const certificates = await InternshipCertificate.find().sort({
            createdAt: -1,
        })

        res.json(certificates);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching certificates",
        })
    }
}

export const generateInternshipCertificateId = async () => {
    const year = new Date().getFullYear();

    const lastCertificate = await InternshipCertificate.findOne({
        certificate_id: { $regex: `GS-INT-${year}`},
    }).sort({ createdAt: -1});

    let nextNumber = 1;

    if (lastCertificate) {
        const lastNumber = parseInt(lastCertificate.certificate_id.split("-")[3]);

        nextNumber = lastNumber + 1;
    }

    return `GS-INT-${year}-${String(nextNumber).padStart(4, "0")}`;
}