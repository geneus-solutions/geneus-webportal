import PDFDocument from "pdfkit";
import dayjs from "dayjs";
import path from "path";
import QRCode from "qrcode";
import fs from 'fs';

export const generateOfferLetterPDF = async (data, res) => {
  const {
    offerLetterId = "",
    offerType = "internship",
    employmentType = "",
    candidateName = "",
    candidateEmail = "",
    collegeName = "",
    collegeAddress = "",
    residentialAddress = "",
    designation = "",
    joiningDate = "",
    duration = "",
    stipend = "",
    salary = "",
    issueDate = "",
    verificationUrl = "",
  } = data;

  
  if (!candidateName || !designation || !joiningDate || !issueDate) {
    throw new Error("Missing required fields for generating offer letter");
  }

 
  let verificationUrlString = "";
  if (verificationUrl) {
    try {
      if (typeof verificationUrl === 'string') {
        verificationUrlString = verificationUrl;
      } else if (typeof verificationUrl === 'object') {
        verificationUrlString = JSON.stringify(verificationUrl);
      } else {
        verificationUrlString = String(verificationUrl);
      }
    } catch (error) {
      console.warn("Failed to process verification URL:", error);
      verificationUrlString = "";
    }
  }

  const formattedIssueDate = dayjs(issueDate).format("DD MMMM YYYY");
  const formattedJoiningDate = dayjs(joiningDate).format("DD MMMM YYYY");

  const doc = new PDFDocument({
    size: "A4",
    margin: 55,
  });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${candidateName.replace(/\s+/g, "_")}_Offer_Letter.pdf`
  );

  doc.pipe(res);

  const logoPath = path.join(process.cwd(), "assets", "geneus.png");
  const signPath = path.join(process.cwd(), "assets", "signature.png");

  // =============================
  // HEADER
  // =============================

  try {
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 55, 45, {
        width: 70,
      });
    } else {
      console.warn("Logo file not found at:", logoPath);
    }
  } catch (error) {
    console.warn("Logo not found, continuing without it");
  }

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("#1F5DA8")
    .text("GENEUS SOLUTIONS", 140, 50);

  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("black")
    .text(
      "Sarjapur Road, Bangalore, Karnataka",
      140,
      78
    );

  doc.text(
    "support@geneussolutions.in",
    140,
    92
  );

  doc
    .moveTo(55, 120)
    .lineTo(doc.page.width - 55, 120)
    .strokeColor("#1F5DA8")
    .lineWidth(1.3)
    .stroke();

  // =============================
  // TITLE - OFFER LETTER
  // =============================

  doc.moveDown(3);

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("black")
    .text("OFFER LETTER", {
      align: "center",
    });

  doc.moveDown(1.2);

  // =============================
  // DATE
  // =============================

  doc
    .font("Helvetica")
    .fontSize(11)
    .text(`Date : ${formattedIssueDate}`);

  doc.moveDown(1);

  // =============================
  // TO SECTION
  // =============================

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("To,");

  doc
    .font("Helvetica")
    .fontSize(11)
    .text(candidateName);

  if (offerType === "internship") {
    if (collegeName) {
      doc.text(collegeName);
    }
    if (collegeAddress) {
      doc.text(collegeAddress);
    }
  } else {
    if (residentialAddress) {
      doc.text(residentialAddress);
    }
  }

  if (candidateEmail) {
    doc.text(candidateEmail);
  }

  doc.moveDown(1);

  // =============================
  // SUBJECT
  // =============================

  let subject = "";

  if (offerType === "internship") {
    subject = `Subject: Internship Offer for ${designation}`;
  } else if (employmentType === "contract") {
    subject = `Subject: Contract Employment Offer for ${designation}`;
  } else {
    subject = `Subject: Employment Offer for ${designation}`;
  }

  doc
    .font("Helvetica")
    .fontSize(12)
    .text(subject);

  doc.moveDown(1);

  // =============================
  // SALUTATION
  // =============================

  doc
    .font("Helvetica")
    .fontSize(12)
    .text(`Dear ${candidateName},`);

  doc.moveDown(0.8);

  // =============================
  // INTRODUCTION PARAGRAPH
  // =============================

  let intro = "";

  if (offerType === "internship") {
    if (duration) {
      intro =
        `We are pleased to offer you the position of ${designation} at Geneus Solutions for a duration of ${duration}. This role is project-based and focuses on building and integrating AI capabilities into our Nutri App product.`;
    } else {
      intro =
        `We are pleased to offer you the position of ${designation} at Geneus Solutions. Based on your academic background and skills, we are confident that you will make valuable contributions to our team while gaining practical industry experience.`;
    }
  } else {
    intro =
      `We are delighted to offer you the position of ${designation} at Geneus Solutions. Your qualifications, experience and professional achievements impressed our hiring team, and we are pleased to welcome you to our organization.`;
  }

  doc
    .font("Helvetica")
    .fontSize(11)
    .text(intro, {
      align: "justify",
      lineGap: 4,
    });

  doc.moveDown(1.2);

  // ========================================
  // STIPEND/SALARY SECTION
  // ========================================

  if (offerType === "internship" && stipend) {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("Stipend:");

    doc.moveDown(0.3);

    doc
      .font("Helvetica")
      .fontSize(11)
      .text(`You will be provided a fixed stipend of ${stipend} for the ${duration || "specified"} engagement, payable upon successful completion of the assigned deliverables.`, {
        align: "justify",
        lineGap: 3,
      });

    doc.moveDown(1);
  }

  // ========================================
  // SCOPE OF WORK / RESPONSIBILITIES
  // ========================================

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("Scope of Work:");

  doc.moveDown(0.3);

  const responsibilities =
    offerType === "internship"
      ? [
          "Develop and stabilize a unified AI API for food detection and nutrition value extraction.",
          "Integrate the AI API into the Geneus Solutions Android application.",
          "Ensure complete end-to-end working flow inside the live Android codebase.",
          "Perform basic testing, debugging, and optimization.",
          "Prepare and maintain proper technical documentation for APIs, integration steps, and usage guidelines."
        ]
      : [
          "Design, develop and maintain enterprise applications.",
          "Collaborate with cross-functional teams.",
          "Deliver high-quality and maintainable code.",
          "Participate in sprint planning and code reviews.",
          "Follow company engineering standards and security policies."
        ];

  responsibilities.forEach((item, index) => {
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("black")
      .text(`${index + 1}. ${item}`, {
        indent: 12,
        lineGap: 3,
        align: "justify",
      });
  });

  doc.moveDown(1);

  // ========================================
  // DURATION SECTION
  // ========================================

  if (offerType === "internship" && duration) {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("Duration:");

    doc.moveDown(0.3);

    doc
      .font("Helvetica")
      .fontSize(11)
      .text(`This engagement is valid for ${duration} from the date of joining and may be extended based on project requirements, performance, and mutual agreement. Any extension may involve revised responsibilities and compensation.`, {
        align: "justify",
        lineGap: 3,
      });

    doc.moveDown(1);
  }

  // ========================================
  // CONFIDENTIALITY & INTELLECTUAL PROPERTY
  // ========================================

  if (offerType === "internship") {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("Confidentiality & Intellectual Property:");

    doc.moveDown(0.3);

    doc
      .font("Helvetica")
      .fontSize(11)
      .text("All work produced during the internship will remain the intellectual property of Geneus Solutions. You are expected to maintain strict confidentiality regarding all company data and codebases.", {
        align: "justify",
        lineGap: 3,
      });

    doc.moveDown(1);
  }

  // ========================================
  // ACCEPTANCE
  // ========================================

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("Acceptance:");

  doc.moveDown(0.3);

  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("black")
    .text(
      "Please acknowledge your acceptance of this offer by signing below and sharing a scanned or digitally signed copy.",
      {
        align: "justify",
        lineGap: 3,
      }
    );

  doc.moveDown(2);

  // ========================================
  // CHECK PAGE SPACE
  // ========================================

  if (doc.y > 650) {
    doc.addPage();
  }

  // ========================================
  // SIGNATURE SECTION
  // ========================================

  const signatureY = doc.y;

  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("black")
    .text("For Geneus Solutions", 55, signatureY);

  try {
    if (fs.existsSync(signPath)) {
      doc.image(signPath, 55, signatureY + 18, {
        width: 95,
        height: 45,
      });
    } else {
      console.warn("Signature file not found at:", signPath);
      // Draw a signature line as fallback
      doc
        .moveTo(55, signatureY + 30)
        .lineTo(150, signatureY + 30)
        .strokeColor("black")
        .lineWidth(0.8)
        .stroke();
    }
  } catch (error) {
    console.warn("Signature image not found, drawing line instead");
    doc
      .moveTo(55, signatureY + 30)
      .lineTo(150, signatureY + 30)
      .strokeColor("black")
      .lineWidth(0.8)
      .stroke();
  }

  doc
    .font("Helvetica-Bold")
    .fontSize(11)
    .text("Meenaxi R Sail", 55, signatureY + 80);

  doc
    .font("Helvetica")
    .fontSize(10)
    .text("Founder & Authorized Signatory", 55, signatureY + 96);

  // Date under signature
  doc
    .font("Helvetica")
    .fontSize(10)
    .text(`Date: ${formattedIssueDate}`, 55, signatureY + 112);


const verifyX = doc.page.width - 220;
  const verifyY = signatureY + 20;

  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor("#1F5DA8")
    .text("Verify this certificate at:", verifyX, verifyY, {
      width: 160,
      align: "right",
    });

 
  if (verificationUrl && verificationUrl !== "" && verificationUrl !== "undefined" && verificationUrl !== "null") {
    doc
      .font("Helvetica")
      .fontSize(9)
      .fillColor("#0066CC")
      .text(verificationUrl, verifyX, verifyY + 15, {
        width: 160,
        align: "right",
        underline: true,
      });
  } else {
  
    const fallbackUrl = `${process.env.BASE_URL || "https://geneussolutions.in"}/verify/${offerLetterId || "unknown"}`;
    doc
      .font("Helvetica")
      .fontSize(9)
      .fillColor("#0066CC")
      .text(fallbackUrl, verifyX, verifyY + 15, {
        width: 160,
        align: "right",
        underline: true,
      });
  }
  // ========================================
  // OFFER LETTER ID
  // ========================================

  if (offerLetterId) {
    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .fillColor("black")
      .text(
        `Offer Letter ID : ${offerLetterId}`,
        doc.page.width - 230,
        signatureY + 110,
        {
          width: 180,
          align: "right",
        }
      );
  }

  // ========================================
  // VERIFICATION URL
  // ========================================

  if (verificationUrlString && 
      verificationUrlString !== "undefined" && 
      verificationUrlString !== "null" &&
      verificationUrlString.length > 0) {
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor("#1F5DA8")
      .text(
        verificationUrlString,
        doc.page.width - 230,
        signatureY + 128,
        {
          width: 180,
          align: "right",
        }
      );
  }

  // ========================================
  // FOOTER
  // ========================================

  doc
    .moveTo(55, doc.page.height - 55)
    .lineTo(doc.page.width - 55, doc.page.height - 55)
    .strokeColor("#C8C8C8")
    .lineWidth(0.8)
    .stroke();

  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor("gray")
    .text(
      "This is a system-generated offer letter and does not require a physical signature.",
      55,
      doc.page.height - 42,
      {
        width: doc.page.width - 110,
        align: "center",
      }
    );

  doc.end();
};