// page switcher 
// shows the section matching the URL hash.
const pages = document.querySelectorAll('.page');
const links = document.querySelectorAll('nav ul a');

function showPage() {
  const id = location.hash.replace('#', '') || 'home';
  const target = document.getElementById(id) ? id : 'home';
  pages.forEach(p => p.classList.toggle('active', p.id === target));
  links.forEach(a => a.classList.toggle('active', a.dataset.page === target));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showPage);
showPage();
