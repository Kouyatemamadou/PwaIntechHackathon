import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const shareReportAsFile = async (period) => {
  try {
    // Récupérer l'élément
    const reportElement = document.getElementById('report-content');
    
    if (!reportElement) {
      console.error('Élément report-content non trouvé');
      alert('❌ Élément de rapport non trouvé');
      return;
    }

    console.log('Génération du PDF pour partage...');

    // Capturer l'élément
    const canvas = await html2canvas(reportElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    // Créer le PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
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

    // Ligne
    pdf.setDrawColor(200, 200, 200);
    pdf.line(margin, 30, pageWidth - margin, 30);

    // Image
    const imgData = canvas.toDataURL('image/png');
    let position = 35;
    let heightLeft = imgHeight;

    pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
    heightLeft -= (pageHeight - position - margin);

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= (pageHeight - margin);
    }

    // Convertir en Blob
    const pdfBlob = pdf.output('blob');
    
    // Nom du fichier
    const fileName = `rapport-${period}-${new Date().toISOString().split('T')[0]}.pdf`;
    
    // Créer un File depuis le Blob
    const file = new File([pdfBlob], fileName, { type: 'application/pdf' });

    console.log('PDF généré, tentative de partage...');

    // Vérifier si Web Share API est disponible et supporte les fichiers
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      console.log('Web Share API disponible, partage...');
      await navigator.share({
        files: [file],
        title: 'Rapport Analytics',
        text: `Rapport ${periodLabels[period]} - Domaine Bini`
      });
      console.log('Partage réussi !');
      return true;
    } else {
      // Fallback : télécharger le fichier
      console.log('Web Share API non disponible, téléchargement...');
      const url = window.URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      alert('✅ Rapport téléchargé ! Vous pouvez maintenant le partager manuellement.');
      return true;
    }
  } catch (error) {
    console.error('Erreur lors du partage:', error);
    
    // Si l'utilisateur annule le partage, ce n'est pas une vraie erreur
    if (error.name === 'AbortError') {
      console.log('Partage annulé par l\'utilisateur');
      return false;
    }
    
    alert('❌ Erreur lors du partage : ' + error.message);
    throw error;
  }
};
