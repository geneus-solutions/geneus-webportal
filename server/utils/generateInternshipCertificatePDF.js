import PDFDocument from "pdfkit";
import dayjs from "dayjs";
import path from "path";
import QRCode from "qrcode";

export const generateInternshipPDF = async (data, res) => {
  const {
    certificateId,
    studentName,
    collegeName,
    designation,
    certificationDate,
  } = data;

  const formattedDate = dayjs(certificationDate).format("DD MMMM YYYY");

  const verificationUrl = `http://localhost:5000/api/internship-certificate/verify/${certificateId}`;

  const qrCode = await QRCode.toDataURL(verificationUrl);

  const qrBuffer = Buffer.from(
  qrCode.replace(/^data:image\/png;base64,/, ""),
  "base64"
);
  
  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
    margin: 0,
  });

  const fileName = `${studentName.replace(/\s+/g, "_")}_Internship_Certificate.pdf`;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${fileName}"`
  );

  doc.pipe(res);

  // =============================
  // Assets
  // =============================

  const bgPath = path.join(
    process.cwd(),
    "assets",
    "intern-certificate-bg.png"
  );

  const logoPath = path.join(
    process.cwd(),
    "assets",
    "geneus.png"
  );

  const signPath = path.join(
    process.cwd(),
    "assets",
    "sign.png"
  );

  // =============================
  // Background
  // =============================

  doc.image(bgPath, 0, 0, {
    width: doc.page.width,
    height: doc.page.height,
  });

  // =============================
  // Company Name
  // =============================

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("#2285c7")
    .text("GENEUS SOLUTIONS", 0, 35, {
      align: "center",
    });

  // =============================
  // Company Logo
  // =============================

  doc.image(
    logoPath,
    doc.page.width / 2 - 30,
    68,
    {
      width: 60,
    }
  );

  // =============================
  // Certificate Title
  // =============================

  doc
    .font("Helvetica-Bold")
    .fontSize(30)
    .fillColor("black")
    .text(
      "Certificate of Selection",
      0,
      150,
      {
        align: "center",
      }
    );

  // =============================
  // Student Name
  // =============================

  doc
    .font("Helvetica-Bold")
    .fontSize(24)
    .text(
      studentName,
      0,
      220,
      {
        align: "center",
      }
    );

  // =============================
  // Divider Line
  // =============================

  doc
    .moveTo(170, 252)
    .lineTo(doc.page.width - 170, 252)
    .lineWidth(1)
    .strokeColor("#888")
    .stroke();

 // =============================
// Body
// =============================

const y = 290;


doc
  .font("Helvetica")
  .fontSize(17)
  .fillColor("black")
  .text(
    `from ${collegeName} has successfully secured the`,
    0,
    y,
    {
      align: "center",
    }
  );


doc
  .moveDown(0.6)
  .font("Helvetica-Bold")
  .fontSize(22)
  .text(designation, {
    align: "center",
  });


doc
  .moveDown(0.4)
  .font("Helvetica")
  .fontSize(17)
  .text("internship at Geneus Solutions.", {
    align: "center",
  });


  // =============================
  // Signature
  // =============================

  doc.image(
    signPath,
    doc.page.width / 2 - 48,
    405,
    {
      width: 95,
    }
  );

  doc
    .font("Helvetica-Bold")
    .fontSize(14)
    .text(
      "Authorized Signatory",
      0,
      475,
      {
        align: "center",
      }
    );

  doc
    .font("Helvetica")
    .fontSize(12)
    .text(
      "Geneus Solutions",
      0,
      495,
      {
        align: "center",
      }
    );

  // =============================
  // Footer Left
  // =============================

doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .fillColor("black")
  .text(
    `Date of Certification: ${formattedDate}`,
    doc.page.width - 290,
    525,
    {
      width: 250,
      align: "left",
    }
  );

doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .text(
    `Certificate ID: ${certificateId}`,
    doc.page.width - 290,
    545,
    {
      width: 250,
      align: "left",
    }
  );

const qrX = 90;
const qrY = 470;

doc.image(qrBuffer, qrX, qrY, {
  width: 70,
});

doc
  .font("Helvetica-Bold")
  .fontSize(9)
  .fillColor("black")
  .text("Scan to Verify", qrX - 2, qrY + 75);

  // =============================
  // Footer Bottom
  // =============================

  doc
    .fontSize(9)
    .fillColor("gray")
    .text(
      "*This certificate is system generated and does not require a physical signature.",
      0,
      doc.page.height - 25,
      {
        align: "center",
      }
    );

  doc.end();
};