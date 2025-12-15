import React, { useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { useAuth } from '../providers/AuthProvider'
import { useDeclarations } from '../providers/DeclarationProvider'
import jsPDF from 'jspdf'

const HistoriqueAvis = observer(() => {
  const authViewModel = useAuth()
  const user = authViewModel.user
  const declarationViewModel = useDeclarations()
  const avisCotisation = declarationViewModel.avisCotisation
  const declarations = declarationViewModel.declarations
  
  // Filtrer les avis pour l'utilisateur actuel directement
  const userAvis = useMemo(() => {
    if (!user?.id) return []
    const userDeclarations = declarations.filter(decl => decl.userId === user.id)
    const userDeclarationIds = userDeclarations.map(d => d.id)
    return avisCotisation.filter(avis => userDeclarationIds.includes(avis.declarationId))
  }, [avisCotisation, declarations, user?.id])

  const formatDate = (dateString) => {
    if (!dateString || dateString === '0001-01-01T00:00:00') return 'N/A'
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return 'N/A'
      return date.toLocaleDateString('fr-CA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (e) {
      return 'N/A'
    }
  }

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(montant)
  }

  if (userAvis.length === 0) {
    return (
      <div className="empty-state">
        <p>Aucun avis de cotisation pour le moment.</p>
        <p>Les avis de cotisation apparaîtront ici après le traitement de vos déclarations.</p>
      </div>
    )
  }

  const handleTelecharger = async (avis) => {
    // Récupérer la déclaration complète pour avoir tous les détails
    let declaration = null
    if (avis.declarationId) {
      declaration = await declarationViewModel.getDeclaration(avis.declarationId)
    }
    
    // Si pas de déclaration, chercher dans la liste
    if (!declaration) {
      declaration = declarations.find(d => d.id === avis.declarationId)
    }
    
    // Créer un nouveau document PDF
    const doc = new jsPDF()
    
    // Configuration optimisée pour une seule page
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 15 // Marges réduites
    let yPosition = margin
    
    // Fonction helper pour ajouter du texte (sans pagination, optimisé)
    const addText = (text, fontSize = 10, isBold = false, color = [0, 0, 0], spacing = 3) => {
      doc.setFontSize(fontSize)
      doc.setFont('helvetica', isBold ? 'bold' : 'normal')
      doc.setTextColor(color[0], color[1], color[2])
      const lines = doc.splitTextToSize(text, pageWidth - 2 * margin)
      doc.text(lines, margin, yPosition)
      yPosition += lines.length * (fontSize * 0.32) + spacing
    }
    
    // Fonction pour ajouter une ligne avec label et valeur alignés (optimisé)
    const addLine = (label, value, fontSize = 8, isBold = false, color = [0, 0, 0]) => {
      const labelWidth = 75
      doc.setFontSize(fontSize)
      doc.setFont('helvetica', isBold ? 'bold' : 'normal')
      doc.setTextColor(color[0], color[1], color[2])
      doc.text(label, margin, yPosition)
      doc.text(value, margin + labelWidth, yPosition)
      yPosition += fontSize * 0.35 + 2
    }
    
    // En-tête réduit
    doc.setFillColor(0, 64, 128)
    doc.rect(0, 0, pageWidth, 30, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('REVENU QUÉBEC', pageWidth / 2, 15, { align: 'center' })
    doc.setFontSize(10)
    doc.text('Avis de cotisation', pageWidth / 2, 24, { align: 'center' })
    
    yPosition = 38
    doc.setTextColor(0, 0, 0)
    
    // Informations principales (taille réduite)
    addText('AVIS DE COTISATION', 13, true, [0, 0, 0], 2)
    
    // Informations du contribuable (compact)
    if (avis.prenom || avis.nom) {
      addText('INFORMATIONS DU CONTRIBUABLE', 10, true, [0, 64, 128], 1)
      if (avis.prenom && avis.nom) addLine('Nom complet:', `${avis.prenom} ${avis.nom}`, 8)
      if (avis.nas) addLine('NAS:', avis.nas, 8)
      if (avis.dateNaissance) addLine('Date de naissance:', formatDate(avis.dateNaissance), 8)
      if (avis.adresse || avis.ville || avis.codePostal) {
        const adresseComplete = [avis.adresse, avis.ville, avis.codePostal].filter(Boolean).join(', ')
        if (adresseComplete) addLine('Adresse:', adresseComplete, 8)
      }
      if (avis.courriel) addLine('Courriel:', avis.courriel, 8)
      
      doc.setDrawColor(200, 200, 200)
      doc.line(margin, yPosition, pageWidth - margin, yPosition)
      yPosition += 3
    }
    
    // Informations de l'avis (compact)
    addLine('Référence:', avis.numeroReference, 8)
    addLine('Année fiscale:', String(avis.annee || new Date(avis.date).getFullYear()), 8)
    addLine('Date d\'émission:', formatDate(avis.date), 8)
    const typeAvis = avis.type === 'automatise' ? 'Avis automatisé' : 'Avis personnalisé'
    addLine('Type:', typeAvis, 8, true, [0, 64, 128])
    yPosition += 2
    
    // Section revenus détaillés
    doc.setDrawColor(200, 200, 200)
    doc.line(margin, yPosition, pageWidth - margin, yPosition)
    yPosition += 3
    
    addText('DÉTAIL DES REVENUS', 10, true, [0, 0, 0], 1)
    
    if (declaration) {
      addLine('Revenus d\'emploi:', formatMontant(declaration.revenusEmploi || 0), 8)
      addLine('Revenus d\'investissement:', formatMontant(declaration.revenusInvestissement || 0), 8)
      addLine('Autres revenus:', formatMontant(declaration.revenusAutres || 0), 8)
      doc.setDrawColor(150, 150, 150)
      doc.line(margin + 5, yPosition, pageWidth - margin - 5, yPosition)
      yPosition += 2
      addLine('TOTAL DES REVENUS:', formatMontant(avis.revenusTotal || 0), 8, true)
    } else {
      addLine('Revenus totaux:', formatMontant(avis.revenusTotal || 0), 8)
    }
    yPosition += 2
    
    // Section déductions détaillées
    if (declaration) {
      doc.setDrawColor(200, 200, 200)
      doc.line(margin, yPosition, pageWidth - margin, yPosition)
      yPosition += 3
      
      addText('DÉTAIL DES DÉDUCTIONS', 10, true, [0, 0, 0], 1)
      addLine('Cotisations RPA:', formatMontant(declaration.rpa || 0), 8)
      addLine('Frais médicaux:', formatMontant(declaration.fraisMedicaux || 0), 8)
      addLine('Dons de bienfaisance:', formatMontant(declaration.dons || 0), 8)
      addLine('Autres dépenses:', formatMontant(declaration.autresDepenses || 0), 8)
      doc.setDrawColor(150, 150, 150)
      doc.line(margin + 5, yPosition, pageWidth - margin - 5, yPosition)
      yPosition += 2
      const deductionsTotal = (declaration.rpa || 0) + (declaration.fraisMedicaux || 0) + 
                              (declaration.dons || 0) + (declaration.autresDepenses || 0)
      addLine('TOTAL DES DÉDUCTIONS:', formatMontant(deductionsTotal), 8, true)
      yPosition += 2
      
      // Calcul du revenu imposable
      doc.setDrawColor(200, 200, 200)
      doc.line(margin, yPosition, pageWidth - margin, yPosition)
      yPosition += 3
      addText('CALCUL DU REVENU IMPOSABLE', 9, true, [0, 64, 128], 1)
      const revenuImposable = (avis.revenusTotal || 0) - deductionsTotal
      addLine('Revenus totaux:', formatMontant(avis.revenusTotal || 0), 8)
      addLine('Moins: Déductions:', formatMontant(deductionsTotal), 8)
      doc.setDrawColor(150, 150, 150)
      doc.line(margin + 5, yPosition, pageWidth - margin - 5, yPosition)
      yPosition += 2
      addLine('REVENU IMPOSABLE:', formatMontant(revenuImposable), 8, true, [0, 64, 128])
      yPosition += 2
    }
    
    // Calcul de l'impôt
    doc.setDrawColor(200, 200, 200)
    doc.line(margin, yPosition, pageWidth - margin, yPosition)
    yPosition += 3
    
    addText('CALCUL DE L\'IMPÔT', 10, true, [0, 0, 0], 1)
    if (declaration) {
      const revenuImposable = (avis.revenusTotal || 0) - 
                             ((declaration.rpa || 0) + (declaration.fraisMedicaux || 0) + 
                              (declaration.dons || 0) + (declaration.autresDepenses || 0))
      addLine('Revenu imposable:', formatMontant(revenuImposable), 8)
      addLine('Taux d\'imposition:', '15%', 8)
      doc.setDrawColor(150, 150, 150)
      doc.line(margin + 5, yPosition, pageWidth - margin - 5, yPosition)
      yPosition += 2
      addLine('IMPÔT CALCULÉ:', formatMontant(avis.impotsCalcules || 0), 8, true, [0, 64, 128])
      addText(`(Calcul: ${formatMontant(revenuImposable)} × 15% = ${formatMontant(avis.impotsCalcules || 0)})`, 7, false, [100, 100, 100], 1)
    } else {
      addLine('Impôts calculés:', formatMontant(avis.impotsCalcules || 0), 8)
    }
    yPosition += 2
    
    // Calcul du montant final
    doc.setDrawColor(200, 200, 200)
    doc.line(margin, yPosition, pageWidth - margin, yPosition)
    yPosition += 3
    
    addText('CALCUL DU MONTANT FINAL', 10, true, [0, 0, 0], 1)
    if (declaration) {
      addLine('Impôt calculé:', formatMontant(avis.impotsCalcules || 0), 8)
      addLine('Moins: Impôt retenu:', formatMontant(declaration.impotRetenu || 0), 8)
      doc.setDrawColor(150, 150, 150)
      doc.line(margin + 5, yPosition, pageWidth - margin - 5, yPosition)
      yPosition += 2
    }
    
    if (avis.montantAPayer > 0) {
      addLine('MONTANT À PAYER:', formatMontant(avis.montantAPayer), 9, true, [196, 40, 40])
      if (declaration) {
        addText(`(Calcul: ${formatMontant(avis.impotsCalcules || 0)} - ${formatMontant(declaration.impotRetenu || 0)} = ${formatMontant(avis.montantAPayer)})`, 7, false, [100, 100, 100], 1)
      }
    } else if (avis.remboursement > 0) {
      addLine('REMBOURSEMENT:', formatMontant(avis.remboursement), 9, true, [46, 125, 50])
      if (declaration) {
        addText(`(Calcul: ${formatMontant(declaration.impotRetenu || 0)} - ${formatMontant(avis.impotsCalcules || 0)} = ${formatMontant(avis.remboursement)})`, 7, false, [100, 100, 100], 1)
      }
    } else {
      addLine('SOLDE:', 'Aucun montant', 8, true)
      if (declaration) {
        addText('(Impôt calculé = Impôt retenu)', 7, false, [100, 100, 100], 1)
      }
    }
    yPosition += 2
    
    // Description (compact)
    if (avis.description) {
      doc.line(margin, yPosition, pageWidth - margin, yPosition)
      yPosition += 4
      addText(avis.description, 8, false, [0, 0, 0], 3)
    }
    
    // Section explicative (compact, seulement si nécessaire)
    if (avis.sectionExplicative && yPosition < pageHeight - 40) {
      doc.line(margin, yPosition, pageWidth - margin, yPosition)
      yPosition += 4
      addText('SECTION EXPLICATIVE', 10, true, [0, 64, 128], 2)
      addText(avis.sectionExplicative, 8, false, [0, 0, 0], 2)
      
      if (avis.motifs && avis.motifs.length > 0 && yPosition < pageHeight - 30) {
        const motifsText = avis.motifs.map((motif, index) => `${index + 1}. ${motif}`).join(' | ')
        addText(`Motifs: ${motifsText}`, 8, false, [0, 0, 0], 2)
      }
    }
    
    // Pied de page (compact)
    doc.setFontSize(7)
    doc.setTextColor(128, 128, 128)
    doc.text(
      'Revenu Québec - Document confidentiel',
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    )
    
    // Télécharger le PDF
    doc.save(`avis-cotisation-${avis.numeroReference}.pdf`)
  }

  return (
    <div className="historique-avis">
      {userAvis.map(avis => {
        // Debug: vérifier les données reçues
        console.log('Avis reçu:', avis)
        return (
        <div key={avis.id} className="avis-card">
          <div className="avis-header">
            <div>
              <h4>Avis de Cotisation {avis.annee || new Date(avis.date).getFullYear()}</h4>
              <p className="avis-reference">Réf: {avis.numeroReference}</p>
            </div>
            <div className="avis-header-badges">
              <span className={`type-badge type-${avis.type || 'automatise'}`}>
                {avis.type === 'automatise' ? 'Automatisé' : 'Personnalisé'}
              </span>
              <span className={`statut-badge statut-${avis.statut || 'traite'}`}>
                {avis.statut === 'traite' ? 'Traité' : 'En révision'}
              </span>
            </div>
          </div>
          <div className="avis-body">
            {(avis.prenom || avis.nom || avis.nas) && (
              <div className="avis-contribuable">
                <h5>Informations du contribuable</h5>
                {(avis.prenom || avis.nom) && (
                  <p><strong>Nom complet:</strong> {avis.prenom || ''} {avis.nom || ''}</p>
                )}
                {avis.nas && (
                  <p><strong>NAS:</strong> {avis.nas}</p>
                )}
                {avis.dateNaissance && (
                  <p><strong>Date de naissance:</strong> {formatDate(avis.dateNaissance)}</p>
                )}
                {(avis.adresse || avis.ville || avis.codePostal) && (
                  <p><strong>Adresse:</strong> {[avis.adresse, avis.ville, avis.codePostal].filter(Boolean).join(', ')}</p>
                )}
                {avis.courriel && (
                  <p><strong>Courriel:</strong> {avis.courriel}</p>
                )}
              </div>
            )}
            <div className="avis-info">
              <p><strong>Date d'émission:</strong> {formatDate(avis.date)}</p>
              <p><strong>Revenus totaux:</strong> {formatMontant(avis.revenusTotal || 0)}</p>
              <p><strong>Impôts calculés:</strong> {formatMontant(avis.impotsCalcules || 0)}</p>
              {avis.montantAPayer > 0 && (
                <p><strong>Montant à payer:</strong> {formatMontant(avis.montantAPayer)}</p>
              )}
              {avis.remboursement > 0 && (
                <p><strong>Remboursement:</strong> {formatMontant(avis.remboursement)}</p>
              )}
              {avis.montantAPayer === 0 && avis.remboursement === 0 && (
                <p><strong>Solde:</strong> Aucun montant</p>
              )}
            </div>
            {avis.description && (
              <div className="avis-description">
                <p>{avis.description}</p>
              </div>
            )}
            {avis.sectionExplicative && (
              <div className="avis-explicatif">
                <h5>Section Explicative</h5>
                <p>{avis.sectionExplicative}</p>
                {avis.motifs && avis.motifs.length > 0 && (
                  <div>
                    <strong>Motifs:</strong>
                    <ul>
                      {avis.motifs.map((motif, index) => (
                        <li key={index}>{motif}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="avis-actions">
            <button onClick={async () => await handleTelecharger(avis)} className="btn-telecharger">
              Télécharger l'avis
            </button>
          </div>
        </div>
        )
      })}
    </div>
  )
})

export default HistoriqueAvis

