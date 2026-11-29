import jsPDF from "jspdf";

type ReportData = {
  phq: number;
  gad: number;
  phqLevel: string;
  gadLevel: string;
  recommendation: string;
};

export function generateReport(data: ReportData) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Mental Well - Assessment Report", 20, 20);

  doc.setFontSize(12);
  doc.text(`Depression (PHQ-9): ${data.phq} / 27 - ${data.phqLevel}`, 20, 40);
  doc.text(`Anxiety (GAD-7): ${data.gad} / 21 - ${data.gadLevel}`, 20, 50);

  doc.text("Suggestion:", 20, 70);
  doc.text(doc.splitTextToSize(data.recommendation, 170), 20, 80);

  doc.setFontSize(10);
  doc.text(
    doc.splitTextToSize(
      "This report is a screening aid, not a medical diagnosis. Please talk to a qualified professional about your results.",
      170
    ),
    20,
    110
  );
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 130);

  doc.save("mental-well-report.pdf");
}
