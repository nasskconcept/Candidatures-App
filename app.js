const form = document.getElementById('candidature-form');
const list = document.getElementById('candidatures-list');
const emptyMessage = document.getElementById('empty-message');

let candidatures = JSON.parse(localStorage.getItem('candidatures')) || [];

function saveToStorage() {
  localStorage.setItem('candidatures', JSON.stringify(candidatures));
}

function renderCandidatures() {
  list.innerHTML = '';
  emptyMessage.style.display = candidatures.length === 0 ? 'block' : 'none';

  candidatures.forEach((candidature, index) => {
    const li = document.createElement('li');

    const info = document.createElement('div');
    info.classList.add('candidature-info');

    info.innerHTML = `
    <strong>${candidature.entreprise}</strong>
<span>${candidature.poste}</span>
<span class="statut ${candidature.statut}">
${candidature.statut} – ${candidature.date}
</span>
        ${candidature.commentaire ? `<em>${candidature.commentaire}</em>` : ''}
    `;

    const btnDelete = document.createElement('button');
    btnDelete.textContent = 'x';
    btnDelete.classList.add('delete-btn');

    btnDelete.addEventListener('click', () => {
      candidatures.splice(index, 1);
      saveToStorage();
      renderCandidatures();
    });

    li.appendChild(info);
    li.appendChild(btnDelete);
    list.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

const commentaire = document.getElementById('commentaire').value;
const entreprise = document.getElementById('name').value;
const poste = document.getElementById('poste').value;
const statut = document.getElementById('statut').value;
const date = document.getElementById('date').value;

candidatures.push({ entreprise, poste, statut, date, commentaire });
  saveToStorage();
  renderCandidatures();
  form.reset();
});

renderCandidatures();