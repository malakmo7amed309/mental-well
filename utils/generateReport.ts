import jsPDF from "jspdf";
import { avatarToPng } from "@/lib/avatars";

type ReportData = {
  phq: number;
  gad: number;
  phqLevel: string;
  gadLevel: string;
  recommendation: string;
  name?: string;
  photo?: string;
  avatarId?: string;
};

const GREEN: [number, number, number] = [81, 141, 112];
const INK: [number, number, number] = [31, 41, 55];
const MUTED: [number, number, number] = [107, 114, 128];

function levelColor(level: string): [number, number, number] {
  const l = level.toLowerCase();
  if (l.includes("minimal")) return [34, 139, 94];
  if (l.includes("mild")) return [59, 108, 190];
  if (l.includes("moderate")) return [196, 138, 22];
  return [190, 60, 60];
}

export async function generateReport(data: ReportData) {
  const doc = new jsPDF();
  const face = data.name ? await avatarToPng(data.photo, data.avatarId, data.name) : null;
  const W = doc.internal.pageSize.getWidth();

  // Header band
  doc.setFillColor(...GREEN);
  doc.rect(0, 0, W, 34, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Mental Well", 18, 16);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Assessment report", 18, 24);
  doc.setFontSize(9);
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  doc.text(today, W - 18, 24, { align: "right" });

  doc.setTextColor(...INK);
  let y = 48;

  if (data.name) {
    let tx = 18;
    if (face) {
      doc.addImage(face, "PNG", 18, y - 7, 16, 16);
      tx = 38;
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text("Prepared for", tx, y - 1.5);
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(data.name, tx, y + 5.5);
    y += face ? 17 : 12;
  } else {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...MUTED);
    doc.text("Standard screening questionnaire, PHQ-9 and GAD-7", 18, y);
    y += 10;
  }

  // Score cards
  const cardW = (W - 36 - 8) / 2;
  const cards: Array<[string, number, number, string]> = [
    ["Depression (PHQ-9)", data.phq, 27, data.phqLevel],
    ["Anxiety (GAD-7)", data.gad, 21, data.gadLevel],
  ];
  cards.forEach(([label, score, max, level], i) => {
    const x = 18 + i * (cardW + 8);
    doc.setFillColor(245, 248, 246);
    doc.setDrawColor(225, 232, 227);
    doc.roundedRect(x, y, cardW, 36, 3, 3, "FD");
    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(label, x + 6, y + 9);
    const col = levelColor(level);
    doc.setTextColor(...col);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text(String(score), x + 6, y + 22);
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    const scoreW = doc.getTextWidth(String(score)) + 1;
    doc.text(`of ${max}`, x + 6 + scoreW + 12, y + 22);
    doc.setTextColor(...col);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(level, x + 6, y + 30);
  });
  y += 46;

  // What this means
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("What this means", 18, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(55, 65, 81);
  const body = doc.splitTextToSize(data.recommendation, W - 36);
  doc.text(body, 18, y);
  y += body.length * 5.2 + 10;

  // Suggested next steps
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Suggested next steps", 18, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(55, 65, 81);
  const steps = [
    "Repeat the check-in in two weeks so you can see the trend, not a single day.",
    "Breathing exercise in the app for a few minutes when you feel overwhelmed.",
    "Talk to someone you trust, or a professional, if this continues.",
    "If you ever feel unsafe, call ambulance 123 or the mental health hotline 16328 in Egypt.",
  ];
  steps.forEach((s) => {
    doc.circle(20.5, y - 1.2, 0.9, "F");
    const lines = doc.splitTextToSize(s, W - 44);
    doc.text(lines, 25, y);
    y += lines.length * 4.8 + 2.4;
  });
  y += 6;

  // Disclaimer box
  const disclaimer =
    "This report is a screening aid, not a medical diagnosis. Only a qualified professional can diagnose a condition. Scores describe how often you felt certain things over the last two weeks; they are not a label.";
  doc.setFontSize(9);
  const dLines = doc.splitTextToSize(disclaimer, W - 44);
  const boxH = dLines.length * 4.2 + 10;
  doc.setFillColor(252, 248, 240);
  doc.setDrawColor(240, 230, 210);
  doc.roundedRect(18, y, W - 36, boxH, 3, 3, "FD");
  doc.setTextColor(...MUTED);
  doc.text(dLines, 22, y + 7);
  y += boxH + 10;

  // Footer
  doc.setDrawColor(230, 234, 231);
  doc.line(18, 272, W - 18, 272);
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text("Mental Well, a screening aid. mental-well.pages.dev", 18, 279);
  doc.text("Page 1 of 1", W - 18, 279, { align: "right" });

  doc.save("mental-well-report.pdf");
}
