import { jsPDF } from "jspdf";

export function downloadPredictionReport(prediction, user) {
  const doc = new jsPDF();
  const lines = [
    "Plant Vision Detection System - Prediction Report",
    `Analyst: ${user?.name ?? "Farmer"}`,
    `Crop: ${prediction.crop}`,
    `Disease: ${prediction.disease}`,
    `Confidence: ${prediction.confidence}%`,
    `Healthy: ${prediction.healthy ? "Yes" : "No"}`,
    "",
    `Description: ${prediction.description}`,
    "",
    `Treatment: ${prediction.treatment}`,
    "",
    `Prevention: ${prediction.prevention}`,
    "",
    `Fertilizer: ${prediction.fertilizer}`,
    "",
    `Generated on: ${new Date(prediction.created_at || Date.now()).toLocaleString()}`,
  ];

  doc.setFontSize(12);
  doc.text(lines, 14, 16, { maxWidth: 180 });
  doc.save(`plant-vision-detection-system-report-${Date.now()}.pdf`);
}
