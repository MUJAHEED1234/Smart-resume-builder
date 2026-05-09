import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Export resume preview to PDF using html2canvas + jsPDF
 * @param {string} elementId - ID of the DOM element to capture
 * @param {string} filename - Output filename
 */
export async function exportToPdf(elementId, filename = 'resume.pdf') {
  const element = document.getElementById(elementId);
  if (!element) { alert('Resume preview not found'); return; }

  // Show loading
  const originalBg = element.style.background;
  element.style.background = 'white';

  try {
    const canvas = await html2canvas(element, {
      scale: 2, useCORS: true, backgroundColor: '#ffffff',
      width: element.scrollWidth, height: element.scrollHeight
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 10;

    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= (pdfHeight - 20);

    while (heightLeft > 0) {
      position = heightLeft - imgHeight + 10;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 20);
    }

    pdf.save(filename);
  } catch (err) {
    console.error('PDF export failed:', err);
    alert('PDF export failed. Please try again.');
  } finally {
    element.style.background = originalBg;
  }
}
