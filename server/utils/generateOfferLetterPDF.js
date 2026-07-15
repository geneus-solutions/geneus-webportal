import PDFDocument from "pdfkit";
import dayjs from "dayjs";
import path from "path";
import QRCode from "qrcode";
import fs from "fs";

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
      if (typeof verificationUrl === "string") {
        verificationUrlString = verificationUrl;
      } else if (typeof verificationUrl === "object") {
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

  
  const BODY_FONT = 10;
  const HEADING_FONT = 11;
  const TITLE_FONT = 18;
  const SPACE_AFTER_SECTION = 0.8;
  const SPACE_AFTER_HEADING = 0.3;
  const LINE_GAP_PARAGRAPH = 1.9;
  const LINE_GAP_LIST = 1.2;
  const SPACE_BEFORE_SIGNATURE = 2.0;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${candidateName.replace(/\s+/g, "_")}_Offer_Letter.pdf`,
  );

  doc.pipe(res);

  const logoPath = path.join(process.cwd(), "assets", "geneus.png");
  const signPath = path.join(process.cwd(), "assets", "signature.png");

  // =============================
  // HEADER
  // =============================

  try {
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 55, 40, {
        width: 65,
      });
    } else {
      console.warn("Logo file not found at:", logoPath);
    }
  } catch (error) {
    console.warn("Logo not found, continuing without it");
  }

  doc
    .font("Helvetica-Bold")
    .fontSize(20)
    .fillColor("#1F5DA8")
    .text("GENEUS SOLUTIONS", 135, 45);

  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor("black")
    .text("Sarjapur Road, Bangalore, Karnataka", 135, 72);

  doc.text("support@geneussolutions.in", 135, 84);

  // Header line
  doc
    .moveTo(55, 108)
    .lineTo(doc.page.width - 55, 108)
    .strokeColor("#1F5DA8")
    .lineWidth(1.2)
    .stroke();

  // =============================
  // TITLE - OFFER LETTER
  // =============================

  doc.moveDown(1.8);

  doc
    .font("Helvetica-Bold")
    .fontSize(TITLE_FONT)
    .fillColor("black")
    .text("OFFER LETTER", {
      align: "center",
    });

  doc.moveDown(0.6);

  // =============================
  // DATE
  // =============================

  doc.font("Helvetica").fontSize(BODY_FONT).text(`Date : ${formattedIssueDate}`);

  doc.moveDown(0.6);

  // =============================
  // TO SECTION
  // =============================

  doc.font("Helvetica-Bold").fontSize(HEADING_FONT).text("To,");

  doc.moveDown(0.2);

  doc.font("Helvetica").fontSize(BODY_FONT).text(candidateName);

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

  doc.moveDown(SPACE_AFTER_SECTION);

  // =============================
  // SUBJECT
  // =============================

  let subject = "";

  if (offerType === "internship") {
    subject = `Subject: ${offerType.charAt(0).toUpperCase() + offerType.slice(1)} Offer for ${designation}`;
  } else if (employmentType === "contract") {
    subject = `Subject: Contract Employment Offer for ${designation}`;
  } else {
    subject = `Subject: Employment Offer for ${designation}`;
  }

  doc.font("Helvetica-Bold").fontSize(BODY_FONT).text(subject);

  doc.moveDown(0.6);

  // =============================
  // SALUTATION
  // =============================

  doc.font("Helvetica").fontSize(BODY_FONT).text(`Dear ${candidateName},`);

  doc.moveDown(0.6);

  // =============================
  // INTRODUCTION PARAGRAPH
  // =============================

  let intro = "";

  if (offerType === "internship") {
    if (duration) {
      intro = `We are pleased to offer you the position of ${designation} at Geneus Solutions for a duration of ${duration}. This role is project-based and focuses on building and integrating AI capabilities into our Nutri App product.`;
    } else {
      intro = `We are pleased to offer you the position of ${designation} at Geneus Solutions. Based on your academic background and skills, we are confident that you will make valuable contributions to our team while gaining practical industry experience.`;
    }
  } else {
    intro = `We are delighted to offer you the position of ${designation} at Geneus Solutions. Your qualifications, experience and professional achievements impressed our hiring team, and we are pleased to welcome you to our organization.`;
  }

  doc.font("Helvetica").fontSize(BODY_FONT).text(intro, {
    align: "justify",
    lineGap: LINE_GAP_PARAGRAPH,
  });

  doc.moveDown(SPACE_AFTER_SECTION);

  // ========================================
  // STIPEND/SALARY SECTION
  // ========================================

  if (offerType === "internship" && stipend) {
    doc.font("Helvetica-Bold").fontSize(HEADING_FONT).text("Stipend:");

    doc.moveDown(SPACE_AFTER_HEADING);

    doc
      .font("Helvetica")
      .fontSize(BODY_FONT)
      .text(
        `You will be provided a fixed stipend of ${stipend} for the ${duration || "specified"} engagement, payable upon successful completion of the assigned deliverables.`,
        {
          align: "justify",
          lineGap: LINE_GAP_PARAGRAPH,
        },
      );

    doc.moveDown(SPACE_AFTER_SECTION);
  }

  // ========================================
  // SCOPE OF WORK / RESPONSIBILITIES
  // ========================================

  doc.font("Helvetica-Bold").fontSize(HEADING_FONT).text("Scope of Work:");

  doc.moveDown(SPACE_AFTER_HEADING);

  const responsibilities =
    offerType === "internship"
      ? [
          "Develop and stabilize a unified AI API for food detection and nutrition value extraction.",
          "Integrate the AI API into the Geneus Solutions Android application.",
          "Ensure complete end-to-end working flow inside the live Android codebase.",
          "Perform basic testing, debugging, and optimization.",
          "Prepare and maintain proper technical documentation for APIs, integration steps, and usage guidelines.",
        ]
      : [
          "Design, develop and maintain enterprise applications.",
          "Collaborate with cross-functional teams.",
          "Deliver high-quality and maintainable code.",
          "Participate in sprint planning and code reviews.",
          "Follow company engineering standards and security policies.",
        ];

  responsibilities.forEach((item, index) => {
    doc
      .font("Helvetica")
      .fontSize(BODY_FONT)
      .fillColor("black")
      .text(`${index + 1}. ${item}`, {
        indent: 14,
        lineGap: LINE_GAP_LIST,
        paragraphGap: 1.5,
        align: "justify",
      });
  });

  doc.moveDown(SPACE_AFTER_SECTION);

  // ========================================
  // DURATION SECTION
  // ========================================

  if (offerType === "internship" && duration) {
    doc.font("Helvetica-Bold").fontSize(HEADING_FONT).text("Duration:");

    doc.moveDown(SPACE_AFTER_HEADING);

    doc
      .font("Helvetica")
      .fontSize(BODY_FONT)
      .text(
        `This engagement is valid for ${duration} from the date of joining and may be extended based on project requirements, performance, and mutual agreement. Any extension may involve revised responsibilities and compensation.`,
        {
          align: "justify",
          lineGap: LINE_GAP_PARAGRAPH,
        },
      );

    doc.moveDown(SPACE_AFTER_SECTION);
  }

  // ========================================
  // CONFIDENTIALITY & INTELLECTUAL PROPERTY
  // ========================================

  if (offerType === "internship") {
    doc
      .font("Helvetica-Bold")
      .fontSize(HEADING_FONT)
      .text("Confidentiality & Intellectual Property:");

    doc.moveDown(SPACE_AFTER_HEADING);

    doc
      .font("Helvetica")
      .fontSize(BODY_FONT)
      .text(
        "All work produced during the internship will remain the intellectual property of Geneus Solutions. You are expected to maintain strict confidentiality regarding all company data and codebases.",
        {
          align: "justify",
          lineGap: LINE_GAP_PARAGRAPH,
        },
      );

    doc.moveDown(SPACE_AFTER_SECTION);
  }

  // ========================================
  // ACCEPTANCE
  // ========================================

  doc.font("Helvetica-Bold").fontSize(HEADING_FONT).text("Acceptance:");

  doc.moveDown(SPACE_AFTER_HEADING);

  doc
    .font("Helvetica")
    .fontSize(BODY_FONT)
    .fillColor("black")
    .text(
      "Please acknowledge your acceptance of this offer by signing below and sharing a scanned or digitally signed copy.",
      {
        align: "justify",
        lineGap: LINE_GAP_PARAGRAPH,
      },
    );

  doc.moveDown(SPACE_BEFORE_SIGNATURE);

  // ========================================
  // SIGNATURE SECTION - At the bottom
  // ========================================

  const signatureY = doc.y;

  // "For Geneus Solutions" text
  doc
    .font("Helvetica")
    .fontSize(BODY_FONT)
    .fillColor("black")
    .text("For Geneus Solutions", 55, signatureY);

  // Signature image
  try {
    if (fs.existsSync(signPath)) {
      doc.image(signPath, 55, signatureY + 14, {
        width: 90,
        height: 40,
      });
    } else {
      console.warn("Signature file not found at:", signPath);
      doc
        .moveTo(55, signatureY + 22)
        .lineTo(155, signatureY + 22)
        .strokeColor("black")
        .lineWidth(0.8)
        .stroke();
    }
  } catch (error) {
    console.warn("Signature image not found, drawing line instead");
    doc
      .moveTo(55, signatureY + 22)
      .lineTo(155, signatureY + 22)
      .strokeColor("black")
      .lineWidth(0.8)
      .stroke();
  }

  // Name - Bold
  doc
    .font("Helvetica-Bold")
    .fontSize(BODY_FONT)
    .text("Meenaxi R Sail", 55, signatureY + 60);

  // Title
  doc
    .font("Helvetica")
    .fontSize(9)
    .text("Founder & Authorized Signatory", 55, signatureY + 74);

  // Date
  doc
    .font("Helvetica")
    .fontSize(9)
    .text(`Date: ${formattedIssueDate}`, 55, signatureY + 88);

  // ========================================
  // VERIFICATION SECTION - Right side
  // ========================================

  const verifyX = doc.page.width - 210;
  const verifyY = signatureY + 14;

  doc
    .font("Helvetica-Bold")
    .fontSize(8.5)
    .fillColor("#1F5DA8")
    .text("Verify this certificate at:", verifyX, verifyY, {
      width: 160,
      align: "right",
    });

  if (
    verificationUrl &&
    verificationUrl !== "" &&
    verificationUrl !== "undefined" &&
    verificationUrl !== "null"
  ) {
    doc
      .font("Helvetica")
      .fontSize(7.5)
      .fillColor("#0066CC")
      .text(verificationUrl, verifyX, verifyY + 12, {
        width: 160,
        align: "right",
        underline: true,
      });
  } else {
    const fallbackUrl = `${process.env.BASE_URL || "https://geneussolutions.in"}/verify/${offerLetterId || "unknown"}`;
    doc
      .font("Helvetica")
      .fontSize(7.5)
      .fillColor("#0066CC")
      .text(fallbackUrl, verifyX, verifyY + 12, {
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
      .fontSize(9)
      .fillColor("black")
      .text(
        `Offer Letter ID : ${offerLetterId}`,
        doc.page.width - 210,
        signatureY + 86,
        {
          width: 160,
          align: "right",
        },
      );
  }

  // ========================================
  // FOOTER - Minimal
  // ========================================

  doc
    .moveTo(55, doc.page.height - 50)
    .lineTo(doc.page.width - 55, doc.page.height - 50)
    .strokeColor("#C8C8C8")
    .lineWidth(0.5)
    .stroke();

  doc
    .font("Helvetica")
    .fontSize(7)
    .fillColor("gray")
    .text(
      "This is a system-generated offer letter and does not require a physical signature.",
      55,
      doc.page.height - 38,
      {
        width: doc.page.width - 110,
        align: "center",
      },
    );

  doc.end();
};