import jsPDF from "jspdf";

type ReportData = {
  score: number;
  level: string;
  risk: number;
  recommendation: string;
};

export function generateReport(data: ReportData) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Mental Health Assessment Report", 20, 20);

  doc.setFontSize(12);

  doc.text(`Score: ${data.score}`, 20, 40);
  doc.text(`Level: ${data.level}`, 20, 50);
  doc.text(`Risk: ${data.risk}%`, 20, 60);

  doc.text("Recommendation:", 20, 80);
  doc.text(data.recommendation, 20, 90);

  doc.text(
    `Generated on: ${new Date().toLocaleDateString()}`,
    20,
    120
  );

  doc.save("mental-health-report.pdf");
}