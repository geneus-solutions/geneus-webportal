import PDFDocument from "pdfkit";
import dayjs from "dayjs";
import path from "path";

export const generateOfferLetterPDF = (data, res) => {
  const {
    offerLetterId,
    candidateName,
    collegeName,
    designation,
    joiningDate,
    duration,
    stipend,
    issueDate,
  } = data;

  const formattedIssueDate = dayjs(issueDate).format("DD MMMM YYYY");
  const formattedJoiningDate = dayjs(joiningDate).format("DD MMMM YYYY");

  const doc = new PDFDocument({
    size: "A4",
    margin: 60,
  });

  const fileName = `${candidateName.replace(/\s+/g, "_")}_Offer_Letter.pdf`;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);

  doc.pipe(res);

  // =============================
  // Assets
  // =============================

  const logoPath = path.join(process.cwd(), "assets", "geneus.png");

  const signPath = path.join(process.cwd(), "assets", "sign.png");

  // =============================
  // Company Logo
  // =============================

  doc.image(logoPath, 60, 40, {
    width: 70,
  });

  // =============================
  // Company Name
  // =============================

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("#2285c7")
    .text("GENEUS SOLUTIONS", 145, 55);

  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("gray")
    .text("Bangalore, India", 145, 82);

  // Divider
  doc
    .moveTo(60, 120)
    .lineTo(doc.page.width - 60, 120)
    .strokeColor("#2285c7")
    .lineWidth(1.5)
    .stroke();

  // =============================
  // Offer Letter Title
  // =============================

  doc
    .font("Helvetica-Bold")
    .fontSize(24)
    .fillColor("black")
    .text("OFFER LETTER", 0, 145, {
      align: "center",
    });

  // =============================
  // Date
  // =============================

  doc
    .font("Helvetica")
    .fontSize(12)
    .text(`Date: ${formattedIssueDate}`, 60, 195);

  // =============================
  // Candidate Name
  // =============================

  doc.moveDown(2).font("Helvetica").fontSize(13).text(`Dear ${candidateName},`);

  // =============================
  // Body
  // =============================

  doc.moveDown();

  doc.text(
    `We are pleased to offer you the position of ${designation} at Geneus Solutions. Your profile and academic achievements at ${collegeName} impressed our hiring team, and we are delighted to welcome you.`,
    {
      align: "justify",
      lineGap: 5,
    },
  );

  doc.moveDown();

  doc.text(
    `Your internship will commence on ${formattedJoiningDate} and will continue for a duration of ${duration}.`,
    {
      align: "justify",
      lineGap: 5,
    },
  );

  doc.moveDown();

  doc.text(`Stipend: ${stipend}`, {
    lineGap: 5,
  });

  doc.moveDown();

  doc.text(
    `During the internship, you will work with our engineering team on real-world software development projects while enhancing your technical and professional skills.`,
    {
      align: "justify",
      lineGap: 5,
    },
  );

  doc.moveDown();

  doc.text(
    `We believe your enthusiasm and dedication will make valuable contributions to Geneus Solutions. We look forward to working with you.`,
    {
      align: "justify",
      lineGap: 5,
    },
  );

  // =============================
  // Closing
  // =============================

  doc.moveDown(2);

  doc.text("Congratulations and welcome aboard!");

  doc.moveDown(3);

  // =============================
  // Signature
  // =============================

  doc.image(signPath, 60, doc.y - 10, {
    width: 100,
  });

  doc.moveDown(3);

  doc.font("Helvetica-Bold").text("Authorized Signatory");

  doc.font("Helvetica").text("Geneus Solutions");

  // =============================
  // Offer Letter ID
  // =============================

  const footerY = doc.y - 20;

  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor("black")
    .text(`Offer Letter ID: ${offerLetterId}`, doc.page.width - 220, footerY, {
      width: 160,
      align: "right",
    });

  doc.end();
};
