// On sélectionne tous les boutons de la page
const btns = document.querySelectorAll('button')

// On sélectionne toutes les cartes (éléments avec la classe "card")
const cards = document.querySelectorAll('.card')

// On affiche dans la console les boutons et les cartes sélectionnés
console.log(btns, cards);

// Cette fonction va filtrer les cartes quand on clique sur un bouton
const cardsFilter = (e) => {
  // On enlève la classe "active" du bouton actuellement actif
  document.querySelector('.active').classList.remove('active');

  // On ajoute la classe "active" au bouton sur lequel on vient de cliquer
  e.target.classList.add('active');

  // Pour chaque carte...
  cards.forEach(card => {
    // On ajoute la classe "filtre" pour cacher la carte par défaut
    card.classList.add('filtre');

    // Si le nom de la carte correspond au nom du bouton cliqué
    // OU si le bouton cliqué a le nom "tous"
    if (card.dataset.name === e.target.dataset.name || e.target.dataset.name === "tous") {
      // Alors on enlève la classe "filtre" pour afficher la carte
      card.classList.remove('filtre');
    }
  });
}

// Pour chaque bouton, on ajoute un écouteur d'événement "click"
// Quand on clique sur un bouton, on appelle la fonction cardsFilter
btns.forEach(button => button.addEventListener('click', cardsFilter));