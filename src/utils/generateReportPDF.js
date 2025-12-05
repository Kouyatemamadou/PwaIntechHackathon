import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generateReportPDF = async (period) => {
  try {
    // Récupérer l'élément
    const reportElement = document.getElementById('report-content');
    
    if (!reportElement) {
      console.error('Élément report-content non trouvé');
      alert('❌ Élément de rapport non trouvé');
      return;
    }

    console.log('Capture de l\'élément en cours...');

    // Capturer l'élément en image avec html2canvas
    const canvas = await html2canvas(reportElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    console.log('Capture terminée, génération du PDF...');

    // Créer le PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Marges
    const margin = 10;
    const imgWidth = pageWidth - (margin * 2);
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // En-tête
    pdf.setFontSize(20);
    pdf.setTextColor(76, 175, 80);
    pdf.text('Rapport Analytics', margin, 15);
    
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    const periodLabels = {
      week: 'Cette semaine',
      month: 'Ce mois',
      quarter: 'Ce trimestre',
      year: 'Cette année'
    };
    pdf.text(`Période : ${periodLabels[period] || period}`, margin, 22);
    pdf.text(`Date : ${new Date().toLocaleDateString('fr-FR')}`, margin, 27);

    // Ligne de séparation
    pdf.setDrawColor(200, 200, 200);
    pdf.line(margin, 30, pageWidth - margin, 30);

    // Convertir le canvas en image
    const imgData = canvas.toDataURL('image/png');
    
    // Ajouter l'image au PDF
    let position = 35;
    let heightLeft = imgHeight;

    // Première page
    pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
    heightLeft -= (pageHeight - position - margin);

    // Pages supplémentaires si nécessaire
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= (pageHeight - margin);
    }

    // Pied de page sur toutes les pages
    const totalPages = pdf.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(
        `Page ${i} / ${totalPages}`,
        pageWidth / 2,
        pageHeight - 5,
        { align: 'center' }
      );
    }

    // Télécharger le PDF
    const fileName = `rapport-${period}-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
    
    console.log('PDF généré avec succès !');
    return true;
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    alert('❌ Erreur lors de la génération du PDF : ' + error.message);
    throw error;
  }
};
