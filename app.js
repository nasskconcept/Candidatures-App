const form = document.getElementById('candidature-form');
const listCandidatures = document.querySelector('ul');

const candidatures = [];

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const entreprise = document.getElementById('name').value;
  const poste = document.getElementById('poste').value;
  const statut = document.getElementById('statut').value;

  // objet candidature
  const candidature = { entreprise, poste, statut };
  candidatures.push(candidature);

  // création du li
  const li = document.createElement('li');
  li.textContent = `${entreprise} - ${poste} : ${statut} `;

  // bouton supprimer
  const btnDelete = document.createElement('button');
  btnDelete.textContent = 'Supprimer';

  // événement suppression
  btnDelete.addEventListener('click', function () {
    // supprimer du DOM
    li.remove();

    // supprimer du tableau
    const index = candidatures.indexOf(candidature);
    candidatures.splice(index, 1);
  });

  // assemblage
  li.appendChild(btnDelete);
  listCandidatures.appendChild(li);

  form.reset();
});
