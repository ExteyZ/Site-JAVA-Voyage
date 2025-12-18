// Fonction pour calculer le total
function calculer() {
    // Récupérer toutes les checkboxes
    let pasteque = document.getElementById('pasteque');
    let banane = document.getElementById('banane');
    let pomme = document.getElementById('pomme');
    
    // Initialiser le total à 0
    let total = 0;
    
    // Si pastèque est cochée, ajouter 5
    if (pasteque.checked) {
        total = total + 5;
    }
    
    // Si banane est cochée, ajouter 10
    if (banane.checked) {
        total = total + 10;
    }
    
    // Si pomme est cochée, ajouter 7
    if (pomme.checked) {
        total = total + 7;
    }
    
    // Afficher le total
    document.getElementById('total').textContent = total;
}

// Fonction pour tout réinitialiser
function reset() {
    // Décocher toutes les cases
    document.getElementById('pasteque').checked = false;
    document.getElementById('banane').checked = false;
    document.getElementById('pomme').checked = false;
    
    // Remettre le total à 0
    document.getElementById('total').textContent = 0;
}