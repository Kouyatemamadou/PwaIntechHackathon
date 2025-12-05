import jsPDF from 'jspdf';
import { formatCurrency, formatDate, formatTime } from './formatters';

export const generateHistoryPDF = async (historyData, filters = {}) => {
  try {
    console.log('Génération du PDF historique...');

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 15;

    // En-tête
    pdf.setFillColor(255, 140, 66);
    pdf.rect(0, 0, pageWidth, 40, 'F');

    pdf.setFontSize(24);
    pdf.setTextColor(255, 255, 255);
    pdf.text('Historique des Scans', margin, 20);

    pdf.setFontSize(11);
    pdf.setTextColor(255, 255, 255);
    pdf.text(`Généré le ${formatDate(new Date())} à ${formatTime(new Date())}`, margin, 30);

    // Statistiques globales
    const totalScans = historyData.length;
    const totalPeople = historyData.reduce((sum, h) => sum + h.groupSize, 0);
    const totalRevenue = historyData.reduce((sum, h) => sum + h.price, 0);

    let yPos = 50;

    // Box stats
    pdf.setFillColor(245, 247, 250);
    pdf.roundedRect(margin, yPos, pageWidth - (margin * 2), 25, 3, 3, 'F');

    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    
    const statsY = yPos + 8;
    pdf.text('Total Scans:', margin + 5, statsY);
    pdf.setTextColor(76, 175, 80);
    pdf.setFontSize(14);
    pdf.text(totalScans.toString(), margin + 5, statsY + 7);

    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text('Total Personnes:', margin + 50, statsY);
    pdf.setTextColor(255, 140, 66);
    pdf.setFontSize(14);
    pdf.text(totalPeople.toString(), margin + 50, statsY + 7);

    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text('Revenus Totaux:', margin + 100, statsY);
    pdf.setTextColor(139, 92, 246);
    pdf.setFontSize(14);
    pdf.text(formatCurrency(totalRevenue), margin + 100, statsY + 7);

    yPos += 35;

    // Filtres appliqués
    if (filters.searchTerm || filters.filterType !== 'all') {
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      let filterText = 'Filtres: ';
      if (filters.searchTerm) filterText += `Recherche="${filters.searchTerm}" `;
      if (filters.filterType !== 'all') filterText += `Type="${filters.filterType}"`;
      pdf.text(filterText, margin, yPos);
      yPos += 8;
    }

    // Ligne de séparation
    pdf.setDrawColor(220, 220, 220);
    pdf.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 10;

    // En-têtes du tableau
    pdf.setFillColor(76, 175, 80);
    pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');

    pdf.setFontSize(9);
    pdf.setTextColor(255, 255, 255);
    pdf.setFont(undefined, 'bold');
    
    const colX = {
      date: margin + 2,
      nom: margin + 30,
      type: margin + 85,
      personnes: margin + 110,
      prix: margin + 140
    };

    pdf.text('Date/Heure', colX.date, yPos + 6);
    pdf.text('Nom du visiteur', colX.nom, yPos + 6);
    pdf.text('Type', colX.type, yPos + 6);
    pdf.text('Pers.', colX.personnes, yPos + 6);
    pdf.text('Prix', colX.prix, yPos + 6);

    yPos += 10;
    pdf.setFont(undefined, 'normal');

    // Données
    historyData.forEach((scan, index) => {
      // Vérifier si on doit ajouter une page
      if (yPos > pageHeight - 30) {
        pdf.addPage();
        yPos = 20;
        
        // Réafficher les en-têtes
        pdf.setFillColor(76, 175, 80);
        pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');
        pdf.setFontSize(9);
        pdf.setTextColor(255, 255, 255);
        pdf.setFont(undefined, 'bold');
        pdf.text('Date/Heure', colX.date, yPos + 6);
        pdf.text('Nom du visiteur', colX.nom, yPos + 6);
        pdf.text('Type', colX.type, yPos + 6);
        pdf.text('Pers.', colX.personnes, yPos + 6);
        pdf.text('Prix', colX.prix, yPos + 6);
        yPos += 10;
        pdf.setFont(undefined, 'normal');
      }

      // Ligne alternée
      if (index % 2 === 0) {
        pdf.setFillColor(250, 250, 250);
        pdf.rect(margin, yPos - 4, pageWidth - (margin * 2), 8, 'F');
      }

      pdf.setFontSize(8);
      pdf.setTextColor(60, 60, 60);

      // Date et heure
      const scanDate = new Date(scan.scannedAt);
      pdf.text(formatDate(scanDate), colX.date, yPos);
      pdf.setFontSize(7);
      pdf.setTextColor(120, 120, 120);
      pdf.text(formatTime(scanDate), colX.date, yPos + 3);

      // Nom
      pdf.setFontSize(8);
      pdf.setTextColor(60, 60, 60);
      const name = scan.visitorName.length > 25 
        ? scan.visitorName.substring(0, 25) + '...' 
        : scan.visitorName;
      pdf.text(name, colX.nom, yPos);

      // Type avec badge couleur
      const typeColors = {
        adulte: [33, 150, 243],
        enfant: [255, 193, 7],
        groupe: [156, 39, 176],
        vip: [255, 87, 34]
      };
      const color = typeColors[scan.ticketType] || [150, 150, 150];
      pdf.setFillColor(...color);
      pdf.roundedRect(colX.type, yPos - 3, 20, 5, 1, 1, 'F');
      pdf.setFontSize(7);
      pdf.setTextColor(255, 255, 255);
      pdf.text(scan.ticketType.toUpperCase(), colX.type + 2, yPos + 1);

      // Personnes
      pdf.setFontSize(8);
      pdf.setTextColor(60, 60, 60);
      pdf.text(scan.groupSize.toString(), colX.personnes + 5, yPos);

      // Prix
      pdf.setTextColor(76, 175, 80);
      pdf.setFont(undefined, 'bold');
      pdf.text(formatCurrency(scan.price), colX.prix, yPos);
      pdf.setFont(undefined, 'normal');

      yPos += 10;
    });

    // Pied de page sur toutes les pages
    const totalPages = pdf.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(
        `Page ${i} / ${totalPages}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      );
      pdf.text(
        '© 2025 Domaine Bini - Document confidentiel',
        pageWidth / 2,
        pageHeight - 5,
        { align: 'center' }
      );
    }

    // Télécharger
    const fileName = `historique-scans-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);

    console.log('PDF généré avec succès !');
    return true;
  } catch (error) {
    console.error('Erreur génération PDF:', error);
    throw error;
  }
};
