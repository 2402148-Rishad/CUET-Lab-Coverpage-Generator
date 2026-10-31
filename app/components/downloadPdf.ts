// A4 at 96 DPI: 210mm x 297mm
const PAGE_W = 794;
const PAGE_H = 1123;

export async function downloadCoverPagePdf(
  element: HTMLElement,
  filename: string
): Promise<void> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff",
    useCORS: true,
    width: PAGE_W,
    height: PAGE_H,
    windowWidth: PAGE_W,
    onclone: (doc) => {
      const el = doc.getElementById(element.id);
      if (!el) return;
      el.style.transform = "none";
      el.style.boxShadow = "none";
    },
  });

  const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  pdf.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 210, 297);
  pdf.save(filename);
}
