(function () {
  'use strict';
  var menu = document.querySelector('[data-menu-toggle]');
  var nav = document.querySelector('[data-nav]');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? '✕ Close' : '☰ Menu';
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = '☰ Menu';
      });
    });
  }
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  var buttons = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-project-card]');
  var search = document.querySelector('[data-project-search]');
  var count = document.querySelector('[data-project-count]');
  var selected = 'all';
  function filterProjects() {
    var query = search ? search.value.toLowerCase().trim() : '';
    var visible = 0;
    cards.forEach(function (card) {
      var categories = (card.getAttribute('data-categories') || '').split(' ');
      var passCategory = selected === 'all' || categories.includes(selected);
      var passSearch = !query || card.textContent.toLowerCase().includes(query);
      card.hidden = !(passCategory && passSearch);
      if (!card.hidden) visible++;
    });
    document.querySelectorAll('[data-project-group]').forEach(function (group) {
      var hasVisibleCard = Array.from(group.querySelectorAll('[data-project-card]')).some(function (card) { return !card.hidden; });
      group.hidden = !hasVisibleCard;
    });
    if (count) count.textContent = visible + ' project' + (visible === 1 ? '' : 's') + ' shown';
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      selected = button.dataset.filter;
      buttons.forEach(function (b) { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
      filterProjects();
    });
  });
  if (search) search.addEventListener('input', filterProjects);
  filterProjects();
})();
