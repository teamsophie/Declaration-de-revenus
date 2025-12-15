import React from 'react'

function PiecesJustificatives({ piecesJustificatives, onChange }) {
  const pieces = piecesJustificatives || []

  const handleAddPiece = () => {
    const newPiece = {
      id: Date.now().toString(),
      nom: '',
      type: '',
      description: ''
    }
    onChange([...pieces, newPiece])
  }

  const handleRemovePiece = (id) => {
    onChange(pieces.filter(p => p.id !== id))
  }

  const handleChangePiece = (id, field, value) => {
    onChange(pieces.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ))
  }

  const handleFileUpload = (id, event) => {
    const file = event.target.files[0]
    if (file) {
      // Vérifier la taille du fichier (max 5MB)
      const maxSize = 5 * 1024 * 1024 // 5MB en bytes
      if (file.size > maxSize) {
        alert(`Le fichier est trop volumineux. Taille maximale : 5MB. Taille actuelle : ${(file.size / 1024 / 1024).toFixed(2)}MB`)
        event.target.value = '' // Réinitialiser l'input
        return
      }

      // Vérifier le type de fichier
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(file.type)) {
        alert('Type de fichier non autorisé. Formats acceptés : PDF, JPG, PNG, DOC, DOCX')
        event.target.value = '' // Réinitialiser l'input
        return
      }

      // Lire le fichier comme base64 ou stocker les informations du fichier
      const reader = new FileReader()
      reader.onloadend = () => {
        onChange(pieces.map(p => 
          p.id === id ? { 
            ...p, 
            fichier: reader.result,
            nomFichier: file.name,
            typeFichier: file.type,
            tailleFichier: file.size
          } : p
        ))
      }
      reader.onerror = () => {
        alert('Erreur lors de la lecture du fichier')
        event.target.value = '' // Réinitialiser l'input
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveFile = (id) => {
    onChange(pieces.map(p => 
      p.id === id ? { 
        ...p, 
        fichier: null,
        nomFichier: null,
        typeFichier: null,
        tailleFichier: null
      } : p
    ))
  }

  return (
    <div className="section">
      <h2 className="section-title">Pièces Justificatives</h2>
      <p className="section-description">
        Vous pouvez joindre des pièces justificatives numériques si elles sont requises pour remplir votre déclaration.
      </p>

      {pieces.length === 0 ? (
        <p className="empty-state-text">Aucune pièce justificative ajoutée</p>
      ) : (
        pieces.map((piece, index) => (
          <div key={piece.id} className="piece-justificative-card">
            <h4>Pièce #{index + 1}</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Nom de la pièce</label>
                <input
                  type="text"
                  value={piece.nom}
                  onChange={(e) => handleChangePiece(piece.id, 'nom', e.target.value)}
                  placeholder="Ex: Relevé T4"
                />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select
                  value={piece.type}
                  onChange={(e) => handleChangePiece(piece.id, 'type', e.target.value)}
                >
                  <option value="">Sélectionner un type</option>
                  <option value="t4">Relevé T4</option>
                  <option value="t5">Relevé T5</option>
                  <option value="facture">Facture</option>
                  <option value="releve">Relevé bancaire</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                value={piece.description}
                onChange={(e) => handleChangePiece(piece.id, 'description', e.target.value)}
                placeholder="Description de la pièce"
              />
            </div>
            <div className="form-group">
              <label>Fichier</label>
              {piece.nomFichier ? (
                <div className="file-upload-info">
                  <div className="file-info">
                    <span className="file-name">📄 {piece.nomFichier}</span>
                    {piece.tailleFichier && (
                      <span className="file-size">
                        ({(piece.tailleFichier / 1024).toFixed(2)} KB)
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(piece.id)}
                    className="btn-remove-file"
                  >
                    Supprimer le fichier
                  </button>
                </div>
              ) : (
                <div className="file-upload-container">
                  <input
                    type="file"
                    id={`file-upload-${piece.id}`}
                    onChange={(e) => handleFileUpload(piece.id, e)}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    style={{ display: 'none' }}
                  />
                  <label htmlFor={`file-upload-${piece.id}`} className="btn-upload">
                    📤 Téléverser un fichier
                  </label>
                  <span className="file-hint">PDF, JPG, PNG, DOC, DOCX (max 5MB)</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleRemovePiece(piece.id)}
              className="btn-remove-piece"
            >
              Supprimer cette pièce
            </button>
          </div>
        ))
      )}

      <button
        type="button"
        onClick={handleAddPiece}
        className="btn-add-piece"
      >
        + Ajouter une pièce justificative
      </button>
    </div>
  )
}

export default PiecesJustificatives

